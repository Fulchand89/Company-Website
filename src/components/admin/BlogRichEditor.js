"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bold,
  Check,
  Code,
  Eye,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Pilcrow,
  Quote,
  Redo2,
  RemoveFormatting,
  Sparkles,
  Underline,
  Undo2,
  Unlink,
  Upload,
  X,
} from "lucide-react";
import {
  ensureFormattedBlogHtml,
  hasBlockHtmlMarkup,
  hasMeaningfulBlogContent,
  plainTextToHtml,
  sanitizeEditorHtml,
  sanitizeHref,
  sanitizeImageSrc,
} from "@/lib/blogContent";

function escapeHtmlAttr(val) {
  return String(val || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtmlText(val) {
  return String(val || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export default function BlogRichEditor({
  value = "",
  onChange,
  editorKey = "new",
  uploadEndpoint = "/api/admin/blogs/upload",
  defaultImageAlt = "Blog image",
  placeholder = "Write or paste your blog content normally without HTML tags...",
}) {
  const [mode, setMode] = useState("visual"); // "visual" | "html"
  const [activeFormats, setActiveFormats] = useState({
    block: "p",
    bold: false,
    italic: false,
    underline: false,
    ul: false,
    ol: false,
  });

  // Inline popovers for Link and Image insertion (avoids window.prompt)
  const [showLinkBar, setShowLinkBar] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");
  const [linkText, setLinkText] = useState("");
  const [linkNeedsText, setLinkNeedsText] = useState(false);

  const [showImageBar, setShowImageBar] = useState(false);
  const [imageUrlInput, setImageUrlInput] = useState("");
  const [imageAltInput, setImageAltInput] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [inlineError, setInlineError] = useState("");

  const editorRef = useRef(null);
  const fileInputRef = useRef(null);
  const savedRangeRef = useRef(null);
  const lastHtmlRef = useRef("");

  const isEmpty = !hasMeaningfulBlogContent(value);

  const saveSelection = () => {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || !editorRef.current) return;
    const range = sel.getRangeAt(0);
    if (editorRef.current.contains(range.commonAncestorContainer)) {
      savedRangeRef.current = range.cloneRange();
    }
  };

  const restoreSelection = () => {
    if (!editorRef.current) return;
    editorRef.current.focus();
    const sel = window.getSelection();
    if (!sel) return;
    if (savedRangeRef.current) {
      sel.removeAllRanges();
      sel.addRange(savedRangeRef.current);
    } else {
      // Place caret at end if no saved selection exists
      const range = document.createRange();
      range.selectNodeContents(editorRef.current);
      range.collapse(false);
      sel.removeAllRanges();
      sel.addRange(range);
      savedRangeRef.current = range;
    }
  };

  const updateToolbarState = () => {
    if (mode !== "visual" || !editorRef.current) return;
    try {
      const sel = window.getSelection();
      if (!sel || sel.rangeCount === 0) return;
      if (!editorRef.current.contains(sel.anchorNode)) return;

      const blockRaw = (document.queryCommandValue("formatBlock") || "p")
        .toString()
        .replace(/[<>]/g, "")
        .toLowerCase();

      setActiveFormats({
        block: ["h2", "h3", "blockquote"].includes(blockRaw) ? blockRaw : "p",
        bold: document.queryCommandState("bold"),
        italic: document.queryCommandState("italic"),
        underline: document.queryCommandState("underline"),
        ul: document.queryCommandState("insertUnorderedList"),
        ol: document.queryCommandState("insertOrderedList"),
      });
    } catch {
      // Ignore queryCommandState errors when selection is outside editable area
    }
  };

  const syncFromDom = () => {
    if (!editorRef.current) return;
    const cleaned = sanitizeEditorHtml(editorRef.current.innerHTML);
    lastHtmlRef.current = cleaned;
    onChange(cleaned);
    updateToolbarState();
  };

  // Sync external value or modal reset into contentEditable without moving typing caret
  useEffect(() => {
    if (mode !== "visual" || !editorRef.current) return;
    const formatted = value ? ensureFormattedBlogHtml(value) : "";
    if (formatted !== lastHtmlRef.current) {
      editorRef.current.innerHTML = formatted;
      lastHtmlRef.current = formatted;
      if (formatted && formatted !== value) {
        onChange(formatted);
      }
    }
    try {
      document.execCommand("defaultParagraphSeparator", false, "p");
    } catch {
      // Not supported in all browsers; sanitizeEditorHtml normalizes blocks cleanly
    }
  }, [value, mode, editorKey, onChange]);

  const execEditorCommand = (command, commandValue = null) => {
    if (mode !== "visual" || !editorRef.current) return;
    editorRef.current.focus();
    try {
      if (
        command === "formatBlock" &&
        !(editorRef.current.textContent || "").trim() &&
        !editorRef.current.querySelector("h2,h3,p,blockquote,ul,ol")
      ) {
        editorRef.current.innerHTML = "<p><br></p>";
        const range = document.createRange();
        range.selectNodeContents(editorRef.current.firstChild);
        range.collapse(true);
        const sel = window.getSelection();
        if (sel) {
          sel.removeAllRanges();
          sel.addRange(range);
        }
      }

      const nextValue =
        command === "formatBlock" && activeFormats.block === commandValue
          ? "p"
          : commandValue;

      document.execCommand("defaultParagraphSeparator", false, "p");
      document.execCommand(command, false, nextValue);
    } catch (err) {
      console.error("Editor command failed:", err);
    }
    syncFromDom();
  };

  const handlePaste = (e) => {
    if (mode !== "visual") return;
    e.preventDefault();
    setInlineError("");

    const htmlData = e.clipboardData?.getData("text/html") || "";
    const plainData = e.clipboardData?.getData("text/plain") || "";

    let htmlToInsert = "";
    if (htmlData.trim()) {
      htmlToInsert = sanitizeEditorHtml(htmlData);
    } else if (plainData.trim()) {
      htmlToInsert = hasBlockHtmlMarkup(plainData)
        ? sanitizeEditorHtml(plainData)
        : plainTextToHtml(plainData);
    }

    if (!htmlToInsert) return;

    restoreSelection();
    try {
      document.execCommand("insertHTML", false, htmlToInsert);
    } catch {
      // Fallback node insertion if insertHTML fails
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0) {
        const range = sel.getRangeAt(0);
        range.deleteContents();
        const frag = range.createContextualFragment(htmlToInsert);
        range.insertNode(frag);
      }
    }
    syncFromDom();
  };

  const handleOpenLinkBar = () => {
    saveSelection();
    setShowImageBar(false);
    setInlineError("");

    const sel = window.getSelection();
    const selectedText = sel ? sel.toString() : "";
    let existingHref = "";
    if (sel && sel.anchorNode) {
      const parentEl =
        sel.anchorNode.nodeType === 1 ? sel.anchorNode : sel.anchorNode.parentElement;
      const anchor = parentEl?.closest?.("a");
      if (anchor) {
        existingHref = anchor.getAttribute("href") || "";
      }
    }

    setLinkUrl(existingHref);
    setLinkText(selectedText);
    setLinkNeedsText(!selectedText.trim() && !existingHref);
    setShowLinkBar((prev) => !prev);
  };

  const handleApplyLink = () => {
    setInlineError("");
    const safeUrl = sanitizeHref(linkUrl);
    if (!safeUrl) {
      setInlineError("Please enter a valid URL starting with https://, http://, or /");
      return;
    }

    restoreSelection();
    const sel = window.getSelection();
    const hasSelection = sel && !sel.isCollapsed && sel.toString().trim().length > 0;

    const isExternal =
      /^https?:\/\//i.test(safeUrl) && !/guptatechweb\.com/i.test(safeUrl);
    const targetAttrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";

    if (hasSelection) {
      const selectedHtml = escapeHtmlText(sel.toString());
      document.execCommand(
        "insertHTML",
        false,
        `<a href="${escapeHtmlAttr(safeUrl)}"${targetAttrs}>${selectedHtml}</a>`
      );
    } else {
      const label = (linkText || safeUrl).trim();
      document.execCommand(
        "insertHTML",
        false,
        `<a href="${escapeHtmlAttr(safeUrl)}"${targetAttrs}>${escapeHtmlText(label)}</a> `
      );
    }

    setShowLinkBar(false);
    setLinkUrl("");
    setLinkText("");
    syncFromDom();
  };

  const handleUnlink = () => {
    restoreSelection();
    document.execCommand("unlink", false, null);
    setShowLinkBar(false);
    syncFromDom();
  };

  const insertImageIntoEditor = (rawSrc, rawAlt) => {
    const safeSrc = sanitizeImageSrc(rawSrc);
    if (!safeSrc) {
      setInlineError("Please provide a valid image URL or upload an image file.");
      return;
    }

    const alt = (rawAlt || defaultImageAlt).trim();
    if (mode !== "visual") {
      const tag = `<p><img src="${escapeHtmlAttr(safeSrc)}" alt="${escapeHtmlAttr(
        alt
      )}" loading="lazy" style="max-width:100%;height:auto"></p>`;
      onChange((value ? value.trimEnd() + "\n" : "") + tag);
      setShowImageBar(false);
      setImageUrlInput("");
      setImageAltInput("");
      setInlineError("");
      return;
    }

    restoreSelection();
    const imgHtml = `<p><img src="${escapeHtmlAttr(safeSrc)}" alt="${escapeHtmlAttr(
      alt
    )}" loading="lazy" style="max-width:100%;height:auto" /></p><p><br></p>`;

    document.execCommand("insertHTML", false, imgHtml);
    setShowImageBar(false);
    setImageUrlInput("");
    setImageAltInput("");
    setInlineError("");
    syncFromDom();
  };

  const handleInlineImageUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setUploadingImage(true);
    setInlineError("");
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch(uploadEndpoint, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setInlineError(data.error || "Failed to upload image.");
        return;
      }

      if (mode === "visual") {
        insertImageIntoEditor(data.url, imageAltInput || file.name.replace(/\.[^.]+$/, ""));
      } else {
        const alt = escapeHtmlAttr(imageAltInput || defaultImageAlt);
        const tag = `<p><img src="${escapeHtmlAttr(data.url)}" alt="${alt}" loading="lazy" style="max-width:100%;height:auto"></p>`;
        onChange((value ? value.trimEnd() + "\n" : "") + tag);
        setShowImageBar(false);
        setImageAltInput("");
      }
    } catch (err) {
      console.error(err);
      setInlineError("Error occurred while uploading image.");
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSwitchMode = (targetMode) => {
    if (targetMode === mode) return;
    setShowLinkBar(false);
    setShowImageBar(false);
    setInlineError("");

    if (targetMode === "visual") {
      const formatted = value ? sanitizeEditorHtml(ensureFormattedBlogHtml(value)) : "";
      lastHtmlRef.current = "";
      onChange(formatted);
      setMode("visual");
    } else {
      const currentHtml = editorRef.current
        ? sanitizeEditorHtml(editorRef.current.innerHTML)
        : value;
      lastHtmlRef.current = currentHtml;
      onChange(currentHtml);
      setMode("html");
    }
  };

  const handleFormatPlainTextButton = () => {
    const formatted = ensureFormattedBlogHtml(value || "");
    onChange(formatted);
  };

  const toolbarBtnClass = (isActive = false) =>
    `p-1.5 rounded-lg border text-xs transition cursor-pointer flex items-center gap-1 ${
      isActive
        ? "bg-red-600/20 text-red-400 border-red-600/50"
        : "bg-zinc-900/70 text-gray-300 border-zinc-800 hover:bg-zinc-800 hover:text-white"
    }`;

  return (
    <div className="border border-gray-700 bg-[#1e1e21] rounded-xl overflow-hidden focus-within:border-red-600 transition-colors">
      {/* Toolbar */}
      <div className="bg-[#141417] border-b border-gray-800 px-3 py-2 flex flex-wrap items-center justify-between gap-2">
        {mode === "visual" ? (
          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              title="Normal Paragraph"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => execEditorCommand("formatBlock", "p")}
              className={toolbarBtnClass(activeFormats.block === "p")}
            >
              <Pilcrow className="w-3.5 h-3.5" />
              <span className="hidden sm:inline font-semibold">Text</span>
            </button>

            <button
              type="button"
              title="Section Heading (H2)"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => execEditorCommand("formatBlock", "h2")}
              className={toolbarBtnClass(activeFormats.block === "h2")}
            >
              <Heading2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline font-semibold">H2</span>
            </button>

            <button
              type="button"
              title="Subheading (H3)"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => execEditorCommand("formatBlock", "h3")}
              className={toolbarBtnClass(activeFormats.block === "h3")}
            >
              <Heading3 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline font-semibold">H3</span>
            </button>

            <span className="w-px h-5 bg-gray-800 mx-1" />

            <button
              type="button"
              title="Bold"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => execEditorCommand("bold")}
              className={toolbarBtnClass(activeFormats.bold)}
            >
              <Bold className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              title="Italic"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => execEditorCommand("italic")}
              className={toolbarBtnClass(activeFormats.italic)}
            >
              <Italic className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              title="Underline"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => execEditorCommand("underline")}
              className={toolbarBtnClass(activeFormats.underline)}
            >
              <Underline className="w-3.5 h-3.5" />
            </button>

            <span className="w-px h-5 bg-gray-800 mx-1" />

            <button
              type="button"
              title="Bullet List"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => execEditorCommand("insertUnorderedList")}
              className={toolbarBtnClass(activeFormats.ul)}
            >
              <List className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              title="Numbered List"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => execEditorCommand("insertOrderedList")}
              className={toolbarBtnClass(activeFormats.ol)}
            >
              <ListOrdered className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              title="Quote Block"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => execEditorCommand("formatBlock", "blockquote")}
              className={toolbarBtnClass(activeFormats.block === "blockquote")}
            >
              <Quote className="w-3.5 h-3.5" />
            </button>

            <span className="w-px h-5 bg-gray-800 mx-1" />

            <button
              type="button"
              title="Add Link"
              onMouseDown={(e) => e.preventDefault()}
              onClick={handleOpenLinkBar}
              className={toolbarBtnClass(showLinkBar)}
            >
              <Link2 className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              title="Insert Image"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                saveSelection();
                setShowLinkBar(false);
                setInlineError("");
                setShowImageBar((prev) => !prev);
              }}
              className={toolbarBtnClass(showImageBar)}
            >
              <ImagePlus className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Image</span>
            </button>

            <button
              type="button"
              title="Clear Formatting"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => execEditorCommand("removeFormat")}
              className={toolbarBtnClass(false)}
            >
              <RemoveFormatting className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              title="Undo"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => execEditorCommand("undo")}
              className={toolbarBtnClass(false)}
            >
              <Undo2 className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              title="Redo"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => execEditorCommand("redo")}
              className={toolbarBtnClass(false)}
            >
              <Redo2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleFormatPlainTextButton}
              className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-xs text-gray-200 flex items-center gap-1.5 cursor-pointer transition"
              title="Convert plain text paragraphs and headings into HTML immediately"
            >
              <Sparkles className="w-3.5 h-3.5 text-red-400" />
              <span>Auto-Format Plain Text</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setShowImageBar((prev) => !prev);
                setInlineError("");
              }}
              className={toolbarBtnClass(showImageBar)}
            >
              <ImagePlus className="w-3.5 h-3.5" />
              <span>Insert Image</span>
            </button>
          </div>
        )}

        {/* Mode Switcher */}
        <div className="flex items-center bg-[#0f0f12] border border-gray-800 rounded-lg p-0.5 shrink-0">
          <button
            type="button"
            onClick={() => handleSwitchMode("visual")}
            className={`px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1 cursor-pointer border-none transition ${
              mode === "visual"
                ? "bg-red-600 text-white"
                : "text-gray-400 hover:text-white bg-transparent"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Visual</span>
          </button>
          <button
            type="button"
            onClick={() => handleSwitchMode("html")}
            className={`px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1 cursor-pointer border-none transition ${
              mode === "html"
                ? "bg-red-600 text-white"
                : "text-gray-400 hover:text-white bg-transparent"
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            <span>HTML</span>
          </button>
        </div>
      </div>

      {/* Inline Link Bar */}
      {showLinkBar && mode === "visual" && (
        <div className="bg-[#18181b] border-b border-gray-800 px-3 py-2.5 flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            placeholder="https://guptatechweb.com/..."
            className="flex-1 min-w-[200px] border border-gray-700 bg-[#121215] text-white rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:border-red-600"
          />
          {linkNeedsText && (
            <input
              type="text"
              value={linkText}
              onChange={(e) => setLinkText(e.target.value)}
              placeholder="Link label text"
              className="w-44 border border-gray-700 bg-[#121215] text-white rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:border-red-600"
            />
          )}
          <button
            type="button"
            onClick={handleApplyLink}
            className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer border-none"
          >
            <Check className="w-3.5 h-3.5" /> Apply
          </button>
          <button
            type="button"
            onClick={handleUnlink}
            className="px-2.5 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-gray-200 rounded-lg text-xs flex items-center gap-1 cursor-pointer border border-zinc-700"
            title="Remove link"
          >
            <Unlink className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setShowLinkBar(false);
              setInlineError("");
            }}
            className="p-1.5 text-gray-400 hover:text-white cursor-pointer bg-transparent border-none"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Inline Image Bar */}
      {showImageBar && (
        <div className="bg-[#18181b] border-b border-gray-800 px-3 py-2.5 flex flex-wrap items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleInlineImageUpload}
            className="hidden"
          />
          <button
            type="button"
            disabled={uploadingImage}
            onClick={() => fileInputRef.current?.click()}
            className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 border border-zinc-700 cursor-pointer disabled:opacity-50"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>{uploadingImage ? "Uploading..." : "Upload File"}</span>
          </button>
          <span className="text-[11px] text-gray-500">or</span>
          <input
            type="text"
            value={imageUrlInput}
            onChange={(e) => setImageUrlInput(e.target.value)}
            placeholder="Paste image URL (/uploads/...)"
            className="flex-1 min-w-[180px] border border-gray-700 bg-[#121215] text-white rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:border-red-600"
          />
          <input
            type="text"
            value={imageAltInput}
            onChange={(e) => setImageAltInput(e.target.value)}
            placeholder="Alt text (SEO)"
            className="w-40 border border-gray-700 bg-[#121215] text-white rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:border-red-600"
          />
          <button
            type="button"
            onClick={() => insertImageIntoEditor(imageUrlInput, imageAltInput)}
            className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-semibold cursor-pointer border-none"
          >
            Insert
          </button>
          <button
            type="button"
            onClick={() => {
              setShowImageBar(false);
              setInlineError("");
            }}
            className="p-1.5 text-gray-400 hover:text-white cursor-pointer bg-transparent border-none"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {inlineError && (
        <div className="bg-red-950/60 border-b border-red-900/60 px-3 py-1.5 text-xs text-red-300">
          {inlineError}
        </div>
      )}

      {/* Editor Surface */}
      {mode === "visual" ? (
        <div className="relative">
          {isEmpty && (
            <div className="pointer-events-none absolute top-3 left-4 right-4 text-sm text-gray-500">
              {placeholder}
            </div>
          )}
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            onInput={syncFromDom}
            onBlur={syncFromDom}
            onKeyUp={updateToolbarState}
            onMouseUp={updateToolbarState}
            onFocus={updateToolbarState}
            onPaste={handlePaste}
            className="blog-rich-content scrollbar-hide min-h-[260px] max-h-[420px] overflow-y-auto px-4 py-3 text-sm text-slate-200 focus:outline-none leading-relaxed"
          />
        </div>
      ) : (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste plain text (auto-formatted on save/preview) or HTML like <h2>Title</h2><p>Paragraph...</p>"
          rows={11}
          className="scrollbar-hide w-full bg-[#1e1e21] text-white px-4 py-3 text-sm focus:outline-none font-mono leading-relaxed resize-y"
        />
      )}
    </div>
  );
}
