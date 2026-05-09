import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  const body = (await request.json()) as {
    name?: string;
    email?: string;
    message?: string;
  };

  if (!body.name || !body.email || !body.message) {
    return NextResponse.json(
      { message: "Please complete name, email, and message." },
      { status: 400 }
    );
  }

  try {
    await resend.emails.send({
      from: "Kibco Coffee Contact <onboarding@resend.dev>",
      to: "kibcocoffee@gmail.com",
      replyTo: body.email,
      subject: `New message from ${body.name}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2d1f17;">New contact form submission</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; color: #6f5b49; font-weight: bold; width: 80px;">Name</td>
              <td style="padding: 8px 0;">${body.name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #6f5b49; font-weight: bold;">Email</td>
              <td style="padding: 8px 0;"><a href="mailto:${body.email}">${body.email}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #6f5b49; font-weight: bold; vertical-align: top;">Message</td>
              <td style="padding: 8px 0; white-space: pre-wrap;">${body.message}</td>
            </tr>
          </table>
          <hr style="border: none; border-top: 1px solid #dcc9b4; margin: 24px 0;" />
          <p style="color: #6f5b49; font-size: 12px;">Sent from the Kibco Coffee contact form · Reply directly to this email to respond to ${body.name}</p>
        </div>
      `,
    });

    return NextResponse.json({
      message: "Thanks for writing to us. We will get back within one business day."
    });
  } catch (error) {
    console.error("Resend error:", error);
    return NextResponse.json(
      { message: "Something went wrong. Please try calling or WhatsApp us directly." },
      { status: 500 }
    );
  }
}
