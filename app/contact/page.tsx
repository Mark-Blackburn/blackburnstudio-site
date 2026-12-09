import { Suspense } from "react";

import BusinessAgentContact from "@/components/site/BusinessAgentContact";
import ContactEnquiryForm from "@/components/site/ContactEnquiryForm";
import ContactEnquiryFormFromSearchParams from "@/components/site/ContactEnquiryFormFromSearchParams";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import { SectionEyebrow } from "@/components/studio";
import { domainManagementUrl } from "@/lib/domainManagement";
import { createPageMetadata } from "@/lib/siteConfig";

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Get in touch about websites, domains, hosting, Microsoft 365, photography or ongoing support.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-studio-base text-studio-muted">
      <SiteHeader />

      <main className="editorial-light-theme w-full flex-1 bg-studio-base text-studio-muted">
        <section
          className="mx-auto w-full max-w-5xl px-6 pt-16 pb-24 md:px-8 md:pt-24 md:pb-32"
          aria-labelledby="contact-heading"
        >
          <SectionEyebrow className="text-[#765d34]">Contact</SectionEyebrow>
          <h1
            id="contact-heading"
            className="mt-4 text-4xl font-medium leading-[1.1] tracking-tight text-studio-text md:text-5xl"
          >
            Tell me what you&apos;re working on.
          </h1>
          <p className="mt-6 max-w-3xl text-[0.98rem] leading-relaxed text-studio-muted md:text-[1.02rem]">
            Website, photography, domain, hosting, Microsoft 365 and ongoing
            support enquiries are welcome. Share a few details and I&apos;ll
            come back to you with the most useful next step.
          </p>
          <Suspense fallback={<ContactEnquiryForm />}>
            <ContactEnquiryFormFromSearchParams />
          </Suspense>
          <div className="max-w-4xl">
            <BusinessAgentContact placement="contact" showContact={false} />
          </div>
          <div className="mt-10 grid gap-6 border-t border-studio-border pt-8 md:grid-cols-2 md:gap-10">
            <p className="text-sm leading-relaxed text-studio-dim md:text-base">
              Prefer email? Contact{" "}
              <a
                href="mailto:hello@theblackburn.studio"
                className="text-studio-muted underline decoration-[#b9955a]/70 underline-offset-4 transition hover:text-studio-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
              >
                hello@theblackburn.studio
              </a>
              {" "}directly.
            </p>
            <div className="space-y-4 text-sm leading-relaxed text-studio-dim md:text-base">
              {domainManagementUrl ? (
                <p>
                  Need to manage a domain registered through Blackburn Studio?{" "}
                  <a
                    href={domainManagementUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Access domain management (opens in a new tab)"
                    className="text-studio-muted underline decoration-[#b9955a]/70 underline-offset-4 transition hover:text-studio-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                  >
                    Access domain management
                  </a>
                  .
                </p>
              ) : null}
              <p>Based in Gisborne, working with clients across Victoria.</p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
