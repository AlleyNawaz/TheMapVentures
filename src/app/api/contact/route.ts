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

// Simple email regex validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // 1. Sanitize and trim inputs
    const firstName = escapeHtml(body.firstName?.trim());
    const lastName = escapeHtml(body.lastName?.trim() || "");
    const email = escapeHtml(body.email?.trim());
    const organization = escapeHtml(body.organization?.trim() || "");
    const service = escapeHtml(body.service?.trim());
    const message = escapeHtml(body.message?.trim());

    // 2. Validate required fields and lengths
    const errors: Record<string, string> = {};

    if (!firstName) {
      errors.firstName = "First name is required.";
    } else if (firstName.length < 2) {
      errors.firstName = "First name must be at least 2 characters.";
    }

    if (!email) {
      errors.email = "Email address is required.";
    } else if (!emailRegex.test(email)) {
      errors.email = "Please enter a valid email address.";
    }

    if (!service) {
      errors.service = "Service selection is required.";
    }

    if (!message) {
      errors.message = "Message is required.";
    } else if (message.length < 20) {
      errors.message = "Message must be at least 20 characters.";
    }

    // Return 400 if validation fails
    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ success: false, errors }, { status: 400 });
    }

    // 3. Extract request metadata
    const userAgent = request.headers.get("user-agent") || "Unknown Browser";
    const ipAddress = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "Unknown IP";
    const submissionDate = new Date().toLocaleString("en-US", { timeZone: "UTC" }) + " UTC";

    // 4. Configure Nodemailer transporter using Gmail SMTP
    const gmailUser = process.env.GMAIL_USER || "themapventures@gmail.com";
    const gmailPassword = (process.env.GMAIL_APP_PASSWORD || "pxsn ougb xxbc sxua").replace(/\s+/g, "");

    if (!gmailUser || !gmailPassword) {
      console.error("Missing Gmail SMTP environment variables.");
      return NextResponse.json(
        { success: false, message: "Server configuration error. SMTP credentials missing." },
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

    // 5. Construct & Send Admin Notification Email
    const adminMailHtml = `
      <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; rounded-lg: 12px; background-color: #ffffff;">
        <h2 style="color: #2563eb; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px; margin-top: 0;">New Spatial Project Inquiry</h2>
        
        <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #475569; width: 140px;">First Name:</td>
            <td style="padding: 8px 0; color: #0f172a;">${firstName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #475569;">Last Name:</td>
            <td style="padding: 8px 0; color: #0f172a;">${lastName || "<em>N/A</em>"}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #475569;">Email Address:</td>
            <td style="padding: 8px 0; color: #0f172a;"><a href="mailto:${email}" style="color: #2563eb; text-decoration: none;">${email}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #475569;">Organization:</td>
            <td style="padding: 8px 0; color: #0f172a;">${organization || "<em>N/A</em>"}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #475569;">Service Required:</td>
            <td style="padding: 8px 0; color: #0f172a; font-weight: 500;">${service}</td>
          </tr>
        </table>

        <div style="margin-top: 25px; padding: 15px; background-color: #f8fafc; border-left: 4px solid #2563eb; border-radius: 4px;">
          <h4 style="margin: 0 0 10px 0; color: #1e293b;">Message:</h4>
          <p style="margin: 0; color: #334155; line-height: 1.6; white-space: pre-wrap;">${message}</p>
        </div>

        <div style="margin-top: 30px; padding-top: 15px; border-top: 1px solid #e2e8f0; font-size: 11px; color: #94a3b8; font-family: monospace;">
          <div>Submission Date: ${submissionDate}</div>
          <div>IP Address: ${ipAddress}</div>
          <div>User-Agent: ${userAgent}</div>
        </div>
      </div>
    `;

    const adminMailOptions = {
      from: `"The Map Ventures Contact Form" <${gmailUser}>`,
      to: "themapventures@gmail.com",
      replyTo: email,
      subject: `New Spatial Project Inquiry from ${firstName} ${lastName}`,
      html: adminMailHtml,
    };

    // Send admin notification
    await transporter.sendMail(adminMailOptions);

    // 6. Construct & Send Visitor Confirmation Receipt
    const visitorMailHtml = `
      <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; rounded-lg: 12px; background-color: #ffffff;">
        <h3 style="color: #2563eb; margin-top: 0;">We've received your project inquiry</h3>
        <p style="color: #334155; line-height: 1.6;">Hi ${firstName},</p>
        <p style="color: #334155; line-height: 1.6;">Thank you for contacting <strong>The Map Ventures</strong>.</p>
        <p style="color: #334155; line-height: 1.6;">We have successfully received your consultation request and message parameters. A geospatial engineer from our team will review the specifications and reach out to you shortly.</p>
        
        <div style="margin: 25px 0; padding: 15px; background-color: #f8fafc; border-radius: 6px; font-size: 13px; color: #475569;">
          <strong>Summary of Request:</strong><br />
          Service: ${service}<br />
          Date: ${submissionDate}
        </div>
        
        <p style="color: #334155; line-height: 1.6; margin-bottom: 0;">
          Regards,<br />
          <strong>The Map Ventures</strong>
        </p>
      </div>
    `;

    const visitorMailOptions = {
      from: `"The Map Ventures" <${gmailUser}>`,
      to: email,
      subject: "We've received your project inquiry",
      html: visitorMailHtml,
    };

    // Send confirmation receipt to the visitor (handles errors silently so form submission isn't blocked if visitor's SMTP fails)
    try {
      await transporter.sendMail(visitorMailOptions);
    } catch (err) {
      console.error("Failed to send visitor confirmation email:", err);
    }

    return NextResponse.json({ success: true, message: "Inquiry sent successfully." });

  } catch (error) {
    console.error("Contact API handler error:", error);
    return NextResponse.json(
      { success: false, message: "An unexpected error occurred. Please try again later." },
      { status: 500 }
    );
  }
}
