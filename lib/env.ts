const secretKeys = [
  "APP_SECRET",
  "SESSION_SECRET",
  "OPENAI_API_KEY",
  "ANTHROPIC_API_KEY",
  "EBAY_CLIENT_SECRET"
] as const;

const publicConfigKeys = [
  "APP_URL",
  "AI_PROVIDER",
  "EBAY_ENVIRONMENT",
  "EBAY_CLIENT_ID",
  "EBAY_RU_NAME",
  "EBAY_REDIRECT_URI",
  "EBAY_MARKETPLACE_ID",
  "EBAY_LOCATION_POSTAL_CODE"
] as const;

function mask(value: string | undefined) {
  if (!value) return "";
  if (value.length <= 8) return "set";
  return `${value.slice(0, 4)}...${value.slice(-4)}`;
}

export function getSafeConfigStatus() {
  const publicValues = Object.fromEntries(publicConfigKeys.map((key) => [key, process.env[key] || ""]));
  const secretStatus = Object.fromEntries(secretKeys.map((key) => [key, Boolean(process.env[key])]));
  const maskedValues = {
    EBAY_CLIENT_ID: mask(process.env.EBAY_CLIENT_ID),
    EBAY_RU_NAME: mask(process.env.EBAY_RU_NAME)
  };

  const ebayReady = Boolean(
    process.env.EBAY_CLIENT_ID &&
      process.env.EBAY_CLIENT_SECRET &&
      process.env.EBAY_RU_NAME &&
      process.env.SESSION_SECRET
  );

  return {
    publicValues,
    secretStatus,
    maskedValues,
    ebayReady,
    aiReady: Boolean(process.env.OPENAI_API_KEY || process.env.ANTHROPIC_API_KEY),
    aiProvider: process.env.AI_PROVIDER || "mock"
  };
}
