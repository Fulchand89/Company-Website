import { NextResponse } from "next/server";
import { teamService } from "@/services/teamService";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    try {
      const teamMembers = await teamService.getAllActiveTeamMembers();

      const formattedMembers = (teamMembers || []).map(t => {
        let parsedSocials = {};
        try {
          if (t.social_links) parsedSocials = typeof t.social_links === "string" ? JSON.parse(t.social_links) || {} : t.social_links;
        } catch (_) { }

        return {
          id: t.id,
          name: t.name,
          designation: t.designation,
          role: t.designation,
          img: t.img,
          bio: t.bio,
          social_links: parsedSocials,
          display_order: t.display_order,
          featured: t.featured,
        };
      });

      const responsePayload = {
        data: formattedMembers
      };

      return NextResponse.json(responsePayload, {
        headers: { "Cache-Control": "no-store" }
      });
    } catch (dbError) {
      console.warn("Teams DB query error:", dbError.message);
      return NextResponse.json({ error: "Failed to retrieve team members" }, {
        status: 500,
        headers: { "Cache-Control": "no-store" }
      });
    }
  } catch (error) {
    console.error("GET Teams API Error:", error);
    return NextResponse.json(
      { error: "Failed to retrieve team members" },
      { status: 500 }
    );
  }
}

