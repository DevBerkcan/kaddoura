"use server";

import nodemailer from "nodemailer";

export interface ContactResult {
  ok: boolean;
  error?: string;
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export async function sendContactEmail(
  formData: FormData
): Promise<ContactResult> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !email || !message) {
    return { ok: false, error: "Bitte alle Pflichtfelder ausfüllen." };
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const mailTo = process.env.MAIL_TO ?? smtpUser;

  if (!smtpUser || !smtpPass) {
    return {
      ok: false,
      error: "E-Mail-Versand ist noch nicht konfiguriert. Bitte rufen Sie uns an.",
    };
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.office365.com",
    port: 587,
    secure: false,
    auth: { user: smtpUser, pass: smtpPass },
    tls: { ciphers: "SSLv3" },
  });

  try {
    await transporter.sendMail({
      from: `"Autocenter Kaddoura Website" <${smtpUser}>`,
      to: mailTo,
      replyTo: email,
      subject: `Neue Kontaktanfrage von ${name}`,
      text: [
        `Name: ${name}`,
        `E-Mail: ${email}`,
        phone ? `Telefon: ${phone}` : null,
        "",
        `Nachricht:`,
        message,
      ]
        .filter((l) => l !== null)
        .join("\n"),
      html: `
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>E-Mail:</strong> ${escapeHtml(email)}</p>
        ${phone ? `<p><strong>Telefon:</strong> ${escapeHtml(phone)}</p>` : ""}
        <hr/>
        <p><strong>Nachricht:</strong></p>
        <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
      `,
    });

    return { ok: true };
  } catch (error: unknown) {
    console.error("sendContactEmail error:", error);

    // Keine internen SMTP-Details an Besucher ausgeben.
    return {
      ok: false,
      error:
        "Die Nachricht konnte nicht gesendet werden. Bitte rufen Sie uns an oder schreiben Sie per WhatsApp.",
    };
  }
}

