import { NextResponse } from "next/server";
import { contactService } from "@/services/contactService";
import {
  validateCombinedPhone,
  validateEmailAddress,
  validateMessageText,
  validatePersonName,
} from "@/lib/form-validation";

export async function POST(request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body) {
      return NextResponse.json(
        { error: "Invalid JSON request payload" },
        { status: 400 }
      );
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const service = typeof body.service === "string" ? body.service.trim().slice(0, 80) : null;
    const details = typeof body.details === "string" ? body.details.trim().slice(0, 500) : null;

    const validationError =
      validatePersonName(name, "Full name", { required: true, minLength: 2, maxLength: 45 }) ||
      validateEmailAddress(email) ||
      validateCombinedPhone(phone, { required: true }) ||
      validateMessageText(message, { required: true, minLength: 10, maxLength: 4000 });

    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    const contact = await contactService.createContact({ name, email, phone, message, service, details });

    // Send email notifications. Wrapped in try/catch so SMTP errors don't fail the DB submission.
    try {
      const { emailService } = await import("@/services/emailService");
      await emailService.sendContactEmails({ name, email, phone, message });
    } catch (emailError) {
      console.error("Failed to send contact email notifications:", emailError);
    }

    return NextResponse.json(
      { message: "Contact message submitted successfully", contact },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact API Route Error:", error);
    return NextResponse.json(
      { error: "Failed to submit contact request", details: error.message },
      { status: 500 }
    );
  }
}

// GET handler with optional pagination and status filter
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = searchParams.get("page");
    const limit = searchParams.get("limit");
    const status = searchParams.get("status"); // e.g. "New", "In Review", "All"

    if (page || limit) {
      const p = parseInt(page || "1", 10);
      const l = parseInt(limit || "10", 10);
      const result = await contactService.getPaginatedContacts(p, l, status);
      return NextResponse.json(result);
    }

    const contacts = await contactService.getAllContacts();
    return NextResponse.json(contacts);
  } catch (error) {
    console.error("Get Contacts API Route Error:", error);
    return NextResponse.json(
      { error: "Failed to retrieve messages", details: error.message },
      { status: 500 }
    );
  }
}
