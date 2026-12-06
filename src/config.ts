/**
 * One place to update the future TestFlight link and other public details.
 *
 * Do not paste an invite link until Apple has approved it. Leave the value
 * empty to keep every TestFlight call-to-action in its "Coming soon" state.
 * Never put tester credentials, app passwords, or private addresses here.
 */
export const siteConfig = {
  name: "OrationMail",
  supportEmail: "contact@orationmail.com",
  testFlightInviteUrl: "",
  supportedProviders: ["Private Email"],
} as const;

export const isTestFlightLive = siteConfig.testFlightInviteUrl.trim().length > 0;

if (
  isTestFlightLive &&
  !/^https:\/\//.test(siteConfig.testFlightInviteUrl.trim())
) {
  throw new Error(
    "siteConfig.testFlightInviteUrl must be an https:// link or an empty string.",
  );
}

export const testFlightUrl = siteConfig.testFlightInviteUrl.trim();
