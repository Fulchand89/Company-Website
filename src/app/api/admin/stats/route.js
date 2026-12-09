import { NextResponse } from "next/server";
import { executeQuery } from "@/lib/db";

export async function GET() {
  try {
    const [[counts], recentApps, recentContacts] = await Promise.all([
      executeQuery(`SELECT
        (SELECT COUNT(*) FROM jobs) AS totalJobs,
        (SELECT COUNT(*) FROM applications) AS totalApplications,
        (SELECT COUNT(*) FROM contacts) AS totalContacts`),
      executeQuery("SELECT id, name, position, created_at FROM applications ORDER BY created_at DESC LIMIT 5"),
      executeQuery("SELECT id, name, email, created_at FROM contacts ORDER BY created_at DESC LIMIT 5"),
    ]);

    return NextResponse.json({
      stats: counts,
      recentApplications: recentApps,
      recentContacts: recentContacts,
    });
  } catch (error) {
    console.error("Dashboard Stats API Error:", error);
    return NextResponse.json(
      { error: "Failed to retrieve dashboard statistics" },
      { status: 500 }
    );
  }
}
