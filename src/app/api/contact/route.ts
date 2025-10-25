import { NextResponse } from "next/server";
import { z } from "zod";
import nodemailer from "nodemailer";
import dns from "dns/promises";
import disposableDomains from "disposable-email-domains";

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

async function validateEmailServer(email: string) {
  const domain = email.split("@")[1]?.toLowerCase();

  if (!email || !domain) return "Invalid email";

  if (disposableDomains.includes(domain))
    return "Disposable email is not allowed";

  const blacklisted = ["tempmail.com", "mailinator.com"];
  if (blacklisted.includes(domain)) return "Blacklisted email domain";

  try {
    const mx = await dns.resolveMx(domain);
    if (!mx || mx.length === 0) return "Email domain cannot receive mail";
  } catch (e) {
    return "Invalid email domain";
  }

  return null; // Valid
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    const { name, email, message } = parsed.data;

    const validationError = await validateEmailServer(email);
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    // Setup Nodemailer transporter
    const transporter = nodemailer.createTransport({
      service: "gmail", // or another provider
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // await transporter.sendMail({
    //   from: process.env.SMTP_USER,
    //   to: process.env.CONTACT_RECEIVER_EMAIL,
    //   subject: `New Contact Request from ${name}`,
    //   text: `
    //     Name: ${name}
    //     Email: ${email}
    //     Message: ${message}
    //   `,
    // });

    console.log({ name, email, message });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Email error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
