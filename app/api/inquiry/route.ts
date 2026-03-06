import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { siteConfig } from "@/lib/content";

type InquiryPayload = {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  serviceNeeded: string;
  budgetRange: string;
  projectDetails: string;
};

function validate(payload: Partial<InquiryPayload>) {
  const required: Array<keyof InquiryPayload> = [
    "fullName",
    "company",
    "email",
    "phone",
    "serviceNeeded",
    "budgetRange",
    "projectDetails",
  ];

  for (const key of required) {
    if (!payload[key] || String(payload[key]).trim().length === 0) {
      return `Missing required field: ${key}`;
    }
  }

  if (!String(payload.email).includes("@")) {
    return "Invalid email address.";
  }

  if (String(payload.projectDetails).trim().length < 20) {
    return "Project details should be at least 20 characters.";
  }

  return null;
}

function transportReady() {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_PORT &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      process.env.INQUIRY_TO_EMAIL,
  );
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<InquiryPayload> & { companyWebsite?: string };

    // Honeypot field: bots often fill hidden fields.
    if (body.companyWebsite) {
      return NextResponse.json({ ok: true });
    }

    const error = validate(body);
    if (error) {
      return NextResponse.json({ ok: false, message: error }, { status: 400 });
    }

    if (!transportReady()) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Inquiry service is not configured yet. Please email viscion@viscion.tech directly while setup is pending.",
        },
        { status: 503 },
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const to = process.env.INQUIRY_TO_EMAIL as string;

    await transporter.sendMail({
      from: `Viscion Website <${process.env.SMTP_USER}>`,
      to,
      replyTo: body.email,
      subject: `New Inquiry: ${body.serviceNeeded} - ${body.fullName}`,
      text: [
        `Full Name: ${body.fullName}`,
        `Company: ${body.company}`,
        `Email: ${body.email}`,
        `Phone: ${body.phone}`,
        `Service Needed: ${body.serviceNeeded}`,
        `Budget Range: ${body.budgetRange}`,
        "",
        "Project Details:",
        body.projectDetails,
      ].join("\n"),
      html: `
        <h2>New website inquiry</h2>
        <p><strong>Full Name:</strong> ${body.fullName}</p>
        <p><strong>Company:</strong> ${body.company}</p>
        <p><strong>Email:</strong> ${body.email}</p>
        <p><strong>Phone:</strong> ${body.phone}</p>
        <p><strong>Service Needed:</strong> ${body.serviceNeeded}</p>
        <p><strong>Budget Range:</strong> ${body.budgetRange}</p>
        <p><strong>Project Details:</strong><br/>${String(body.projectDetails).replace(/\n/g, "<br/>")}</p>
        <hr/>
        <p>Source: ${siteConfig.url}</p>
      `,
    });

    return NextResponse.json({ ok: true, message: "Inquiry sent successfully." });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Something went wrong while sending your inquiry. Please try again." },
      { status: 500 },
    );
  }
}
