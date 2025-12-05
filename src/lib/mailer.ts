// src/lib/mailer.ts
import nodemailer from "nodemailer";

const host = process.env.SMTP_HOST;
const port = Number(process.env.SMTP_PORT || 587);
const user = process.env.SMTP_USER;
const pass = process.env.SMTP_PASS;

if (!host || !user || !pass) {
  console.warn("⚠️ SMTP configuration is missing (HOST/USER/PASS).");
}

const transporter = nodemailer.createTransport({
  host,
  port,
  secure: port === 465, // true if you're using 465 (SSL), false otherwise
  auth: {
    user,
    pass,
  },
  // debug: true,
  // logger: true,
});

type SupportedLang = "en" | "ar" | "fr" | "ru";

export interface ContactEmailPayload {
  fullName: string;
  city: string;
  country: string;
  district: string;
  email: string;
  phone: string;
  message: string;
  consent: boolean;
  lang?: SupportedLang; // 👈 optional language flag
}

// 🔤 Language strings for the email
const LANG_CONFIG: Record<
  SupportedLang,
  {
    subjectPrefix: string;
    heading: string;
    intro: string;
    labels: {
      name: string;
      email: string;
      phone: string;
      location: string;
      consent: string;
      message: string;
    };
    consentGiven: string;
    consentNotGiven: string;
    dir: "ltr" | "rtl";
  }
> = {
  en: {
    subjectPrefix: "New Inquiry",
    heading: "New Website Inquiry",
    intro: "You have received a new message via the contact form.",
    labels: {
      name: "Name:",
      email: "Email:",
      phone: "Phone:",
      location: "Location:",
      consent: "Consent:",
      message: "Message:",
    },
    consentGiven: "✅ Given",
    consentNotGiven: "❌ Not Given",
    dir: "ltr",
  },
  ar: {
    subjectPrefix: "استفسار جديد",
    heading: "استفسار جديد من الموقع",
    intro: "لقد تلقيت رسالة جديدة عبر نموذج الاتصال في الموقع.",
    labels: {
      name: "الاسم:",
      email: "البريد الإلكتروني:",
      phone: "الهاتف:",
      location: "الموقع:",
      consent: "الموافقة:",
      message: "الرسالة:",
    },
    consentGiven: "✅ تم إعطاء الموافقة",
    consentNotGiven: "❌ لم يتم إعطاء الموافقة",
    dir: "rtl",
  },
  fr: {
    subjectPrefix: "Nouvelle demande",
    heading: "Nouvelle demande depuis le site",
    intro: "Vous avez reçu un nouveau message via le formulaire de contact.",
    labels: {
      name: "Nom :",
      email: "Email :",
      phone: "Téléphone :",
      location: "Localisation :",
      consent: "Consentement :",
      message: "Message :",
    },
    consentGiven: "✅ Donné",
    consentNotGiven: "❌ Non donné",
    dir: "ltr",
  },
  ru: {
    subjectPrefix: "Новый запрос",
    heading: "Новый запрос с сайта",
    intro: "Вы получили новое сообщение через контактную форму.",
    labels: {
      name: "Имя:",
      email: "Электронная почта:",
      phone: "Телефон:",
      location: "Местоположение:",
      consent: "Согласие:",
      message: "Сообщение:",
    },
    consentGiven: "✅ Согласие дано",
    consentNotGiven: "❌ Согласие не дано",
    dir: "ltr",
  },
};

function getLangConfig(lang?: string) {
  const key: SupportedLang =
    lang && ["en", "ar", "fr", "ru"].includes(lang) ? (lang as SupportedLang) : "en";
  return LANG_CONFIG[key];
}

export async function sendContactEmail(data: ContactEmailPayload) {
  const cfg = getLangConfig(data.lang);

  // You can keep this hardcoded or move to env later
  const to = process.env.SENT_TO || "satis@cagstobacco.com";
//   const to = "hello2mansoor@gmail.com";
  const from = process.env.SMTP_USER;

  if (!to || !from) {
    throw new Error("Email configuration not set on server");
  }

  const subject = `${cfg.subjectPrefix}: ${data.fullName}`;
  const consentText = data.consent ? cfg.consentGiven : cfg.consentNotGiven;

  // Plain text fallback
  const text = `
${cfg.heading}

${cfg.labels.name} ${data.fullName}
${cfg.labels.email} ${data.email}
${cfg.labels.phone} ${data.phone}
${cfg.labels.location} ${data.city}, ${data.district}, ${data.country}
${cfg.labels.consent} ${consentText}

${cfg.labels.message}
${data.message}
  `.trim();

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charSet="utf-8" />
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; background-color: #f4f4f4; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 20px auto; background: #fff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }
        .header { background: #2c3e50; color: #fff; padding: 20px; text-align: center; }
        .header h2 { margin: 0; font-size: 24px; }
        .content { padding: 20px; }
        .field-row { margin-bottom: 10px; border-bottom: 1px solid #eee; padding-bottom: 10px; }
        .field-label { font-weight: bold; color: #555; width: 120px; display: inline-block; }
        .message-box { background: #f9f9f9; padding: 15px; border-left: 4px solid #3498db; margin-top: 20px; border-radius: 4px; }
        .footer { text-align: center; font-size: 12px; color: #aaa; padding: 15px; background: #eee; }
      </style>
    </head>
    <body dir="${cfg.dir}">
      <div class="container">
        <div class="header">
          <h2>${cfg.heading}</h2>
        </div>
        
        <div class="content">
          <p style="font-size: 16px;">${cfg.intro}</p>
          
          <div class="field-row">
            <span class="field-label">${cfg.labels.name}</span> ${data.fullName}
          </div>
          <div class="field-row">
            <span class="field-label">${cfg.labels.email}</span> 
            <a href="mailto:${data.email}" style="color: #3498db; text-decoration: none;">${data.email}</a>
          </div>
          <div class="field-row">
            <span class="field-label">${cfg.labels.phone}</span> 
            <a href="tel:${data.phone}" style="color: #333; text-decoration: none;">${data.phone}</a>
          </div>
          <div class="field-row">
            <span class="field-label">${cfg.labels.location}</span> 
            ${data.city}, ${data.district}, ${data.country}
          </div>
          <div class="field-row" style="border-bottom: none;">
            <span class="field-label">${cfg.labels.consent}</span> 
            ${consentText}
          </div>

          <div class="message-box">
            <strong>${cfg.labels.message}</strong><br/>
            ${data.message.replace(/\n/g, "<br />")}
          </div>
        </div>

        <div class="footer">
          <p>This email was sent automatically from your website contact form.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  const info = await transporter.sendMail({
    from: `"CAGS Tobacco Website" <${from}>`,
    to,
    subject,
    text,
    html,
    replyTo: data.email,
  });

  console.log("--------- EMAIL SENT LOG ---------");
  console.log("Message ID:", info.messageId);
  console.log("Language:", data.lang || "en");
  console.log("----------------------------------");

  return info;
}
