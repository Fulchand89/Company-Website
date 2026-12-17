import { NextResponse } from "next/server";
import { executeQuery, isMissingSchemaError } from "@/lib/db";
import { ensureJobsSchema } from "@/services/jobService";
import { ensureApplicationsSchema } from "@/services/applicationService";
import { ensureContactsSchema } from "@/services/contactService";

async function fetchDashboardStats() {
  const [[counts], recentApps, recentContacts] = await Promise.all([
    executeQuery(`SELECT
      (SELECT COUNT(*) FROM jobs) AS totalJobs,
      (SELECT COUNT(*) FROM applications) AS totalApplications,
      (SELECT COUNT(*) FROM contacts) AS totalContacts`),
    executeQuery("SELECT id, name, position, created_at FROM applications ORDER BY created_at DESC LIMIT 5"),
    executeQuery("SELECT id, name, email, created_at FROM contacts ORDER BY created_at DESC LIMIT 5"),
  ]);

  return {
    stats: counts,
    recentApplications: recentApps,
    recentContacts: recentContacts,
  };
}

export async function GET() {
  try {
    try {
      return NextResponse.json(await fetchDashboardStats());
    } catch (error) {
      if (!isMissingSchemaError(error)) throw error;
      await Promise.all([
        ensureJobsSchema(),
        ensureApplicationsSchema(),
        ensureContactsSchema(),
      ]);
      return NextResponse.json(await fetchDashboardStats());
    }
  } catch (error) {
    console.error("Dashboard Stats API Error:", error);
    return NextResponse.json(
      { error: "Failed to retrieve dashboard statistics" },
      { status: 500 }
    );
  }
}
