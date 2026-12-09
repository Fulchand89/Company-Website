import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { imageContentType, storeImage } from "@/lib/image-storage";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB limit for high-res portfolio images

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

export async function POST(request) {
  if (!(await checkAuth())) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "No valid image file provided" }, { status: 400 });
    }

    if (!imageContentType(file.name)) {
      return NextResponse.json(
        { error: "Invalid file format. Allowed types: JPEG, PNG, WEBP, SVG." },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "Image file exceeds maximum limit of 10 MB." },
        { status: 400 }
      );
    }

    const relativeUrl = await storeImage("portfolio", file);

    return NextResponse.json(
      { message: "Portfolio image uploaded successfully", url: relativeUrl },
      { status: 200 }
    );
  } catch (error) {
    console.error("POST Portfolio Image Upload Error:", error);
    return NextResponse.json(
      { error: "Failed to upload image file." },
      { status: 500 }
    );
  }
}
