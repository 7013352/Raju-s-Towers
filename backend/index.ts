import { Elysia, t } from "elysia";
import { cors } from "@elysiajs/cors";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "https://gmail.com",
  port: Number(process.env.SMTP_PORT) || 465,
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const app = new Elysia()
  .use(cors())
  .get("/", () => ({ status: "ok", service: "Raju's Towers API" }))
  .post(
    "/api/contact",
    async ({ body, set }) => {
      try {
        const { name, email, phone, preferredDate, unit, message } = body;

        await transporter.sendMail({
          from: `"Raju's Towers Sales" <${process.env.SMTP_USER}>`,
          to: process.env.RECEIVER_EMAIL || process.env.SMTP_USER,
          replyTo: email,
          subject: `Private Viewing Request: ${unit || "General Inquiry"} - ${name}`,
          html: `
            <h2>New Viewing / Contact Inquiry</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
            <p><strong>Preferred Date:</strong> ${preferredDate || "Flexible"}</p>
            <p><strong>Interested Unit:</strong> ${unit || "General Residence"}</p>
            <p><strong>Message:</strong><br/>${message || "No additional notes."}</p>
          `,
        });

        await transporter.sendMail({
          from: `"Raju's Towers Concierge" <${process.env.RECEIVER_EMAIL}>`,
          to: email,
          subject: `Your Private Viewing Request at Raju's Towers`,
          html: `
            <h2>Thank you, ${name}</h2>
            <p>We have received your inquiry${unit ? ` for <strong>${unit}</strong>` : ""}.</p>
            <p>Our private sales concierge will contact you shortly to confirm your appointment${preferredDate ? ` for <strong>${preferredDate}</strong>` : ""}.</p>
            <br/>
            <p>Warm regards,<br/><strong>Raju's Towers Sales Team</strong></p>
          `,
        });

        return { success: true, message: "Your viewing request has been sent." };
      } catch (error) {
        console.error("Email send error:", error);
        set.status = 500;
        return { success: false, message: "Failed to send email. Check SMTP settings." };
      }
    },
    {
      body: t.Object({
        name: t.String({ minLength: 1 }),
        email: t.String({ format: "email" }),
        phone: t.Optional(t.String()),
        preferredDate: t.Optional(t.String()),
        unit: t.Optional(t.String()),
        message: t.Optional(t.String()),
      }),
    }
  )
  .listen(Number(process.env.PORT) || 4000);

console.log(`Backend running at http://localhost:${app.server?.port}`);