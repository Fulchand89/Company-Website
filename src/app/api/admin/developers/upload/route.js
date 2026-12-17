import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { imageContentType, storeImage } from "@/lib/image-storage";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

/**
 * Verifies an active admin session cookie before allowing developer uploads.
 * @returns {Promise<boolean>}
 */
async function checkAuth() {
  try {
    const cookieStore = await cookies();
    const cookieName = process.env.SESSION_COOKIE_NAME || "gtw_session";
    const sessionCookie = cookieStore.get(cookieName);

    if (!sessionCookie) return false;

    const decodedValue = decodeURIComponent(sessionCookie.value);
    const session = JSON.parse(decodedValue);

    if (session.role === "admin" && (!session.exp || Date.now() / 1000 < session.exp)) {
      return true;
    }
  } catch (error) {
    console.error("API Auth verification failed:", error);
  }
  return false;
}

/**
 * Stores an uploaded developer avatar image using the configured .env storage path.
 * @param {Request} request
 * @returns {Promise<NextResponse>}
 */
export async function POST(request) {
  if (!(await checkAuth())) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { error: "No valid image file was uploaded" },
        { status: 400 }
      );
    }

    if (!imageContentType(file.name)) {
      return NextResponse.json(
        { error: "Unsupported image format." },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "Image too large. Maximum allowed size is 5 MB." },
        { status: 400 }
      );
    }

    const relativeUrl = await storeImage("developers", file);

    return NextResponse.json(
      { message: "Image uploaded successfully", url: relativeUrl },
      { status: 200 }
    );
  } catch (error) {
    console.error("POST Admin Developer Image Upload Error:", error);
    return NextResponse.json(
      { error: "Failed to process image upload." },
      { status: 500 }
    );
  }
}
