type Msg91Configuration = {
  authKey: string;
  whatsappSenderNumber: string;
  whatsappTemplateName: string;
  whatsappLanguageCode: string;
  smsTemplateId: string;
};

type PhoneMessage = {
  mobile: string;
  message: string;
};

export function getMsg91Configuration(): Msg91Configuration | null {
  const authKey = process.env.MSG91_AUTH_KEY;
  const whatsappSenderNumber = process.env.MSG91_WHATSAPP_SENDER_NUMBER;
  const whatsappTemplateName = process.env.MSG91_WHATSAPP_TEMPLATE_NAME;
  const whatsappLanguageCode = process.env.MSG91_WHATSAPP_TEMPLATE_LANGUAGE_CODE;
  const smsTemplateId = process.env.MSG91_SMS_TEMPLATE_ID;

  if (!authKey || !whatsappSenderNumber || !whatsappTemplateName || !whatsappLanguageCode || !smsTemplateId) {
    return null;
  }

  return { authKey, whatsappSenderNumber, whatsappTemplateName, whatsappLanguageCode, smsTemplateId };
}

export function toMsg91Mobile(mobile: string) {
  const digits = mobile.replace(/\D/g, "");
  return mobile.trim().startsWith("+") || digits.length !== 10 ? digits : `91${digits}`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function submitMessage(
  url: string,
  authKey: string,
  body: unknown,
  channel: "WhatsApp" | "SMS",
) {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      accept: "application/json",
      authkey: authKey,
      "content-type": "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  let result: unknown;
  try {
    result = await response.json();
  } catch {
    throw new Error(`MSG91 ${channel} returned an invalid response (HTTP ${response.status}).`);
  }

  const accepted =
    isRecord(result) &&
    (channel === "WhatsApp"
      ? result.status === "success" && result.hasError !== true
      : result.type === "success");
  if (!response.ok || !accepted) {
    throw new Error(`MSG91 ${channel} did not accept the notification (HTTP ${response.status}).`);
  }
}

export async function sendMsg91WhatsApp(
  config: Msg91Configuration,
  recipients: PhoneMessage[],
) {
  await submitMessage(
    "https://control.msg91.com/api/v5/whatsapp/whatsapp-outbound-message/bulk/",
    config.authKey,
    {
      integrated_number: config.whatsappSenderNumber,
      content_type: "template",
      payload: {
        type: "template",
        template: {
          name: config.whatsappTemplateName,
          language: { code: config.whatsappLanguageCode, policy: "deterministic" },
          to_and_components: recipients.map(({ mobile, message }) => ({
            to: [mobile],
            components: { body_1: { type: "text", value: message } },
          })),
        },
        messaging_product: "whatsapp",
      },
    },
    "WhatsApp",
  );
}

export async function sendMsg91Sms(config: Msg91Configuration, recipients: PhoneMessage[]) {
  await submitMessage(
    "https://control.msg91.com/api/v5/flow",
    config.authKey,
    {
      template_id: config.smsTemplateId,
      short_url: "0",
      realTimeResponse: "1",
      recipients: recipients.map(({ mobile, message }) => ({
        mobiles: mobile,
        VAR1: message,
      })),
    },
    "SMS",
  );
}
