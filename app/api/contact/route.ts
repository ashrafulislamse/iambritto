import { NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json()

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: "Name, email, and message are required" },
        { status: 400 },
      )
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    await transporter.sendMail({
      from: `"iambritto.me" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
      replyTo: `"${name}" <${email}>`,
      to: process.env.CONTACT_EMAIL,
      subject: `💬 New message from ${name} — iambritto.me`,
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}\n\nSent from the iambritto.me website.\nReply directly to this email to respond to ${name}.`,
      html: `
        <div style="font-family: -apple-system, sans-serif; max-width: 480px; padding: 24px; background: #09080A; color: #EDE8DC; border-radius: 8px;">
          <div style="border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 16px; margin-bottom: 16px;">
            <h2 style="margin: 0; color: #C9A227; font-size: 18px;">New message from the website</h2>
          </div>
          <p style="margin: 0 0 8px; color: #8A8274; font-size: 12px; text-transform: uppercase; letter-spacing: 2px;">From</p>
          <p style="margin: 0 0 4px; font-size: 16px;">${name}</p>
          <p style="margin: 0 0 20px; font-size: 14px;"><a href="mailto:${email}" style="color: #C9A227; text-decoration: none;">${email}</a></p>
          <p style="margin: 0 0 8px; color: #8A8274; font-size: 12px; text-transform: uppercase; letter-spacing: 2px;">Message</p>
          <p style="margin: 0; font-size: 16px; line-height: 1.6;">${message}</p>
          <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.1);">
            <p style="margin: 0; color: #8A8274; font-size: 12px;">💡 Just hit Reply to respond directly to ${name}</p>
          </div>
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Email send error:", error)
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 },
    )
  }
}
