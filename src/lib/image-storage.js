import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { uploadedImageUrl } from "./image-url.js";

const categories = new Set(["blogs", "events", "portfolio", "teams", "testimonials", "developers"]);
const mimeTypes = new Map([
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".jfif", "image/jpeg"],
  [".png", "image/png"],
  [".webp", "image/webp"],
  [".svg", "image/svg+xml"],
  [".avif", "image/avif"],
  [".gif", "image/gif"],
]);

function uploadRoots() {
  const bundled = path.resolve("public", "uploads");
  const configured = process.env.IMAGE_UPLOAD_DIR?.trim().replace(/^['"]|['"]$/g, "");
  return configured ? [...new Set([path.resolve(configured), bundled])] : [bundled];
}

export function imageContentType(filename) {
  return mimeTypes.get(path.extname(filename).toLowerCase());
}

export async function storeImage(category, file) {
  const extension = path.extname(file.name).toLowerCase();
  const stem = path.basename(file.name, path.extname(file.name)).replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 120);
  const filename = `${randomUUID()}-${stem}${extension}`;
  const directory = path.join(uploadRoots()[0], category);
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, filename), Buffer.from(await file.arrayBuffer()), { flag: "wx" });
  const { NEXT_PUBLIC_UPLOAD_BASE_URL: uploadBase } = process.env;
  return uploadedImageUrl(category, filename, uploadBase);
}

export async function readImage(category, filename) {
  if (!categories.has(category) || !/^[a-zA-Z0-9_.-]{1,255}$/.test(filename) || !imageContentType(filename)) {
    return null;
  }

  for (const directory of uploadRoots()) {
    try {
      return await readFile(path.join(directory, category, filename));
    } catch (error) {
      if (error.code !== "ENOENT" && error.code !== "ENOTDIR") throw error;
    }
  }

  return null;
}
