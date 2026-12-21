import { NextResponse } from "next/server";
import { Resend } from "resend";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      fullName,
      email,
      phone,
      company,
      projects,
      requirements,
      fileName,
      submittedAt,
    } = body;

    if (!fullName?.trim() || !email?.trim() || !phone?.trim()) {
      return NextResponse.json(
        { success: false, error: "Full name, email, and phone are required." },
        { status: 400 }
      );
    }

    const timestamp = submittedAt || new Date().toISOString();

    console.log("=================================================");
    console.log("NEW DEMO & CONTACT REQUEST SUBMITTED");
    console.log(`Name: ${fullName}`);
    console.log(`Email: ${email}`);
    console.log(`Phone: ${phone}`);
    console.log(`Company: ${company || "N/A"}`);
    console.log(`Projects: ${projects || "N/A"}`);
    console.log(`Requirements: ${requirements || "N/A"}`);
    console.log(`File Attached: ${fileName || "None"}`);
    console.log(`Timestamp: ${timestamp}`);
    console.log("=================================================");

    let emailSent = false;
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey && !resendKey.startsWith("re_dummy")) {
      try {
        const resend = new Resend(resendKey);
        const result = await resend.emails.send({
          from: "GroundUp Demo Requests <onboarding@resend.dev>",
          to: ["krish1506soni@gmail.com"],
          subject: `New GroundUp Inquiry from ${fullName.trim()}`,
          html: `
            <h2>New GroundUp Demo / Contact Inquiry</h2>
            <p><strong>Name:</strong> ${escapeHtml(String(fullName))}</p>
            <p><strong>Email:</strong> ${escapeHtml(String(email))}</p>
            <p><strong>Phone:</strong> ${escapeHtml(String(phone))}</p>
            <p><strong>Company:</strong> ${escapeHtml(String(company || "N/A"))}</p>
            <p><strong>Active Projects:</strong> ${escapeHtml(String(projects || "N/A"))}</p>
            <p><strong>Requirements:</strong> ${escapeHtml(String(requirements || "N/A"))}</p>
            <p><strong>Submitted At:</strong> ${escapeHtml(String(timestamp))}</p>
          `,
        });
        emailSent = !result.error;
        if (result.error) {
          console.warn("Resend delivery notice:", result.error.message);
        }
      } catch (mailError) {
        console.warn("Resend email dispatch skipped:", mailError);
      }
    }

    return NextResponse.json({
      success: true,
      emailSent,
      message: "Demo request received. Our team will reach out shortly.",
      data: { fullName: fullName.trim(), email: email.trim() },
    });
  } catch (error) {
    console.error("Failed to process demo request:", error);
    return NextResponse.json(
      { success: false, error: "Failed to submit request" },
      { status: 500 }
    );
  }
}
