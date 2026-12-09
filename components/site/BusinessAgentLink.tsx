"use client";

import { businessAgentUrl } from "@/lib/businessAgent";
import { sendPublicAnalyticsEvent } from "@/lib/analytics";

export default function BusinessAgentLink({ placement, className, children = "Chat with our AI assistant" }: { placement: string; className?: string; children?: React.ReactNode }) {
  if (!businessAgentUrl) return null;
  return (
    <a href={businessAgentUrl} target="_blank" rel="noopener noreferrer"
      aria-label={typeof children === "string" ? children + " (opens ChatGPT in a new tab)" : "Chat with our AI assistant (opens ChatGPT in a new tab)"}
      className={className}
      onClick={() => sendPublicAnalyticsEvent("business_agent_click", { placement, page_path: window.location.pathname, link_url: businessAgentUrl })}>
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}
