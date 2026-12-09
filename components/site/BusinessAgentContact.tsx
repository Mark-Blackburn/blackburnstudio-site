import BusinessAgentLink from "@/components/site/BusinessAgentLink";
import { businessAgentUrl } from "@/lib/businessAgent";
import { SectionEyebrow, StudioButton } from "@/components/studio";

export default function BusinessAgentContact({ placement, tone = "light", showContact = true }: { placement: string; tone?: "light" | "dark"; showContact?: boolean }) {
  if (!businessAgentUrl) return null;
  return (
    <aside className="mt-10 rounded-2xl border border-studio-border bg-studio-surface px-6 py-7 text-left md:px-8 md:py-9">
      <SectionEyebrow className={tone === "light" ? "text-[#765d34]" : "text-studio-dim"}>Explore your options</SectionEyebrow>
      <h2 className="mt-3 text-2xl font-medium tracking-tight text-studio-text md:text-3xl">Not sure where to start?</h2>
      <p className="mt-4 max-w-[70ch] text-base leading-relaxed text-studio-muted">Whether you&apos;re looking to improve your digital presence, simplify your business processes or explore new technology, our AI assistant can help you identify practical next steps.</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <BusinessAgentLink placement={placement} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-[11px] border border-studio-border px-6 py-2.5 text-sm font-medium text-studio-text transition hover:border-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2 focus-visible:ring-offset-studio-base`} />
        {showContact && <StudioButton href="/contact" variant="primary" tone={tone}>Contact us directly</StudioButton>}
      </div>
      <p className="mt-4 text-sm leading-relaxed text-studio-dim">Opens in ChatGPT. Your individual conversation is not shared with Blackburn Studio. To send an enquiry, use our contact form.</p>
    </aside>
  );
}
