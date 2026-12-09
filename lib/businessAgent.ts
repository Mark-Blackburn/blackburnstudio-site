export const businessAgentUrl =
  process.env.NEXT_PUBLIC_BUSINESS_AGENT_ENABLED === "false"
    ? null
    : "https://chatgpt.com/b/blackburn-studio";
