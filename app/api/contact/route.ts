import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req: NextRequest) {
    const resend = new Resend(process.env.RESEND_API_KEY);
    try {
        const { name, email, service, message } = await req.json();

        if (!name || !email || !service || !message) {
            return NextResponse.json({ error: "All fields are required." }, { status: 400 });
        }

        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
        }

        await resend.emails.send({
            from: "CraftNexa Contact <onboarding@resend.dev>",
            to: ["aakashyadav3131@gmail.com"],
            subject: `New Inquiry from ${name} — ${service}`,
            html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; background: #0d0d0d; color: #fff; padding: 32px; border-radius: 12px;">
          <h2 style="color: #F5C518; margin-bottom: 24px;">New Project Inquiry — CraftNexa</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; color: #888; width: 120px; vertical-align: top;">Name</td>
              <td style="padding: 10px 0; color: #fff;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #888; vertical-align: top;">Email</td>
              <td style="padding: 10px 0; color: #fff;"><a href="mailto:${email}" style="color: #F5C518;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #888; vertical-align: top;">Service</td>
              <td style="padding: 10px 0; color: #fff;">${service}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #888; vertical-align: top;">Message</td>
              <td style="padding: 10px 0; color: #fff;">${message.replace(/\n/g, "<br/>")}</td>
            </tr>
          </table>
        </div>
      `,
        });

        return NextResponse.json({ success: true }, { status: 200 });
    } catch (error) {
        console.error("Contact form error:", error);
        return NextResponse.json({ error: "Failed to send message." }, { status: 500 });
    }
}
