import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Helper to escape HTML characters and prevent HTML injection/XSS
function escapeHtml(str: string): string {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = escapeHtml(body.email?.trim());

    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const gmailUser = process.env.GMAIL_USER;
    const gmailPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");

    if (!gmailUser || !gmailPassword) {
      console.error("Missing Gmail SMTP environment variables.");
      return NextResponse.json(
        { success: false, message: "Server configuration error." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailPassword,
      },
    });

    const submissionDate = new Date().toLocaleString("en-US", { timeZone: "UTC" }) + " UTC";

    const mailHtml = `
      <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff;">
        <h2 style="color: #2563eb; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px; margin-top: 0;">New Newsletter Subscription</h2>
        <p style="color: #334155; line-height: 1.6;">A user has registered their email address to subscribe to updates.</p>
        
        <div style="margin: 20px 0; padding: 15px; background-color: #f8fafc; border-left: 4px solid #2563eb; border-radius: 4px; font-size: 14px;">
          <strong>Subscriber Email:</strong> <a href="mailto:${email}" style="color: #2563eb; text-decoration: none; font-weight: bold;">${email}</a>
        </div>

        <div style="margin-top: 30px; padding-top: 15px; border-top: 1px solid #e2e8f0; font-size: 11px; color: #94a3b8; font-family: monospace;">
          <div>Registration Date: ${submissionDate}</div>
        </div>
      </div>
    `;

    const mailOptions = {
      from: `"The Map Ventures Newsletter" <${gmailUser}>`,
      to: "themapventures@gmail.com",
      replyTo: email,
      subject: `New Newsletter Subscription: ${email}`,
      html: mailHtml,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true, message: "Subscribed successfully." });

  } catch (error) {
    console.error("Subscription API handler error:", error);
    return NextResponse.json(
      { success: false, message: "An unexpected error occurred. Please try again later." },
      { status: 500 }
    );
  }
}
