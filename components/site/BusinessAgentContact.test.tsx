import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import BusinessAgentContact from "./BusinessAgentContact";
import { sendPublicAnalyticsEvent } from "@/lib/analytics";

vi.mock("@/lib/analytics", () => ({ sendPublicAnalyticsEvent: vi.fn() }));

describe("BusinessAgentContact", () => {
  it("offers an external AI option while retaining direct contact", () => {
    render(<BusinessAgentContact placement="home" tone="dark" />);
    expect(screen.getByText("Explore your options")).toHaveClass("text-studio-dim");
    const link = screen.getByRole("link", { name: /Chat with our AI assistant/ });
    expect(link).toHaveAttribute("href", "https://chatgpt.com/b/blackburn-studio");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(screen.getByRole("link", { name: "Contact us directly" })).toHaveAttribute("href", "/contact");
    fireEvent.click(link);
    expect(sendPublicAnalyticsEvent).toHaveBeenCalledWith("business_agent_click", { placement: "home", page_path: window.location.pathname, link_url: "https://chatgpt.com/b/blackburn-studio" });
  });
  it("does not duplicate the direct contact link on the contact page", () => {
    render(<BusinessAgentContact placement="contact" showContact={false} />);
    expect(screen.queryByRole("link", { name: "Contact us directly" })).not.toBeInTheDocument();
  });
});
