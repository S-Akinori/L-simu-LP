import nodemailer from "nodemailer";

export const prerender = false;

const requiredFields = ["company", "name", "email"];

function getEnv(name) {
  return import.meta.env[name] || process.env[name] || "";
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
    },
  });
}

function escapeText(value) {
  return String(value ?? "").replace(/\r/g, "").trim();
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function envBool(name, fallback = false) {
  const value = getEnv(name);
  if (!value) return fallback;
  return value === "true";
}

function getOrigin(value) {
  if (!value || value === "null") return "";

  try {
    return new URL(value).origin;
  } catch {
    return "";
  }
}

function getRequestOrigins(request) {
  const urlOrigin = getOrigin(request.url);
  const host = request.headers.get("host");
  const forwardedHost = request.headers.get("x-forwarded-host");
  const forwardedProto = request.headers.get("x-forwarded-proto") || "https";
  const forwardedOrigins = [forwardedHost, host]
    .filter(Boolean)
    .flatMap((value) => value.split(","))
    .map((value) => value.trim())
    .filter(Boolean)
    .map((value) => {
      const origin = getOrigin(value);
      if (origin) return origin;

      const proto = forwardedProto.split(",")[0].trim() || "https";
      return getOrigin(`${proto}://${value}`);
    })
    .filter(Boolean);

  return [urlOrigin, ...forwardedOrigins].filter(Boolean);
}

function getAllowedOrigins(request) {
  const configuredOrigins = getEnv("CONTACT_ALLOWED_ORIGINS")
    .split(",")
    .map((origin) => getOrigin(origin.trim()))
    .filter(Boolean);

  return new Set([...getRequestOrigins(request), ...configuredOrigins].filter(Boolean));
}

function isAllowedPostSource(request) {
  const allowedOrigins = getAllowedOrigins(request);
  const origin = getOrigin(request.headers.get("origin"));

  if (origin) return allowedOrigins.has(origin);

  const referer = getOrigin(request.headers.get("referer"));
  if (referer) return allowedOrigins.has(referer);

  return envBool("CONTACT_ALLOW_MISSING_ORIGIN", false);
}

function buildMessage(fields) {
  return [
    "L-Simu LPからお問い合わせがありました。",
    "",
    `会社・事務所名: ${fields.company}`,
    `お名前: ${fields.name}`,
    `メールアドレス: ${fields.email}`,
    `電話番号: ${fields.tel || "未入力"}`,
    `業種: ${fields.industry || "未選択"}`,
    "",
    "お問い合わせ内容:",
    fields.message || "未入力",
  ].join("\n");
}

export async function POST({ request }) {
  if (!isAllowedPostSource(request)) {
    return json({ message: "許可されていない送信元です。" }, 403);
  }

  let formData;
  try {
    formData = await request.formData();
  } catch {
    return json({ message: "送信内容を読み取れませんでした。" }, 400);
  }

  const fields = {
    company: escapeText(formData.get("company")),
    name: escapeText(formData.get("name")),
    email: escapeText(formData.get("email")),
    tel: escapeText(formData.get("tel")),
    industry: escapeText(formData.get("industry")),
    message: escapeText(formData.get("message")),
  };

  const missing = requiredFields.filter((field) => !fields[field]);
  if (missing.length > 0) {
    return json({ message: "必須項目を入力してください。" }, 400);
  }

  if (!isValidEmail(fields.email)) {
    return json({ message: "メールアドレスの形式を確認してください。" }, 400);
  }

  const smtpHost = getEnv("SMTP_HOST");
  const smtpPort = Number(getEnv("SMTP_PORT") || 587);
  const smtpSecure = envBool("SMTP_SECURE", smtpPort === 465);
  const smtpUser = getEnv("SMTP_USER");
  const smtpPass = getEnv("SMTP_PASS");
  const mailTo = getEnv("CONTACT_MAIL_TO");
  const mailFrom = getEnv("CONTACT_MAIL_FROM");
  const subjectPrefix = getEnv("CONTACT_MAIL_SUBJECT_PREFIX") || "[L-Simu LP]";

  if (!smtpHost || !mailTo || !mailFrom) {
    return json({ message: "メール送信設定が不足しています。" }, 500);
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    requireTLS: envBool("SMTP_REQUIRE_TLS", smtpPort === 587),
    auth: smtpUser || smtpPass ? { user: smtpUser, pass: smtpPass } : undefined,
  });

  const text = buildMessage(fields);
  const subject = `${subjectPrefix} お問い合わせ: ${fields.company}`;

  try {
    await transporter.sendMail({
      from: mailFrom,
      to: [mailTo, fields.email],
      replyTo: fields.email,
      subject,
      text,
    });
  } catch (error) {
    console.error("Failed to send contact mail:", error);
    return json({ message: "メール送信に失敗しました。時間をおいて再度お試しください。" }, 500);
  }

  return json({ message: "お問い合わせを送信しました。確認メールをお送りしています。" });
}
