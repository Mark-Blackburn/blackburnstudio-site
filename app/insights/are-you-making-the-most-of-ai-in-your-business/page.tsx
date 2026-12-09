import Link from "next/link";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import BusinessAgentLink from "@/components/site/BusinessAgentLink";
import { businessAgentUrl } from "@/lib/businessAgent";
import { SectionEyebrow, StudioButton } from "@/components/studio";
import { absoluteUrl, createPageMetadata } from "@/lib/siteConfig";

const articlePath = "/insights/are-you-making-the-most-of-ai-in-your-business";
const articleTitle = "Are You Making the Most of AI in Your Business?";
const articleDescription = "Explore practical ways small businesses can use AI to reduce administration, improve digital visibility and engage customers through ChatGPT Business Hub.";

export const metadata = createPageMetadata({ title: articleTitle, description: articleDescription, path: articlePath });

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: articleTitle,
  description: articleDescription,
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  mainEntityOfPage: absoluteUrl(articlePath),
  author: { "@type": "Person", name: "Mark Blackburn" },
  publisher: { "@type": "Organization", name: "Blackburn Studio", url: absoluteUrl("/") },
};

export default function AiBusinessArticlePage() {
  return (
    <div className="flex min-h-screen flex-col bg-studio-base text-studio-muted">
      <SiteHeader />
      <main className="editorial-light-theme w-full flex-1 bg-studio-base text-studio-muted">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData) }} />
        <article className="mx-auto w-full max-w-328 px-6 pt-14 pb-20 md:px-8 md:pt-20 md:pb-28">
          <header className="max-w-[78ch]">
            <Link href="/insights" className="inline-flex items-center gap-1.5 text-sm text-studio-dim transition-colors hover:text-studio-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"><span aria-hidden="true">←</span> Insights</Link>
            <SectionEyebrow className="mt-8 text-[#765d34]">AI &amp; business improvement</SectionEyebrow>
            <h1 className="mt-5 max-w-[23ch] text-4xl font-medium leading-[1.05] tracking-tight text-studio-text md:text-6xl">{articleTitle}</h1>
            <p className="mt-7 max-w-[64ch] text-lg leading-relaxed text-studio-muted md:text-xl">Practical opportunities to manage and promote your business, without adding unnecessary complexity.</p>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-studio-dim"><span>Mark Blackburn</span><span>9 December 2026</span><span>5 min read</span></div>
          </header>
          <div className="mt-14 max-w-[72ch] text-base leading-[1.8] text-studio-muted md:mt-16 md:text-[1.08rem]">
            <p>{"Artificial intelligence is changing the way businesses operate, but for many small business owners, finding the time to understand what it can do and where it might genuinely help is a challenge in itself."}</p>
            <p className="mt-6">{"With so many new tools and services appearing, it can be difficult to distinguish between something that will deliver real value and something that will simply introduce more complexity."}</p>
            <p className="mt-6">{"For me, the starting point isn't the technology. It's understanding the business."}</p>
            <section aria-labelledby="ai-section-0" className="mt-14">
              <h2 id="ai-section-0" className="text-3xl font-medium tracking-tight text-studio-text">{"Where could AI help your business?"}</h2>
              <div className="mt-5"><p>{"You don't need to be a technology expert to benefit from AI, and you don't necessarily need to make a significant investment in new software."}</p>
              <p className="mt-6">{"There are already plenty of practical opportunities for small businesses to use AI, including:"}</p></div>
              <ul className="mt-5 list-disc space-y-2 pl-6"><li>{"Drafting customer communications and responding to common enquiries."}</li><li>{"Creating website content and social media posts."}</li><li>{"Preparing quotes, proposals and business documents."}</li><li>{"Summarising meetings and identifying actions."}</li><li>{"Researching products, services and business opportunities."}</li><li>{"Reviewing and improving existing business processes."}</li><li>{"Reducing repetitive administrative work."}</li><li>{"Making business information easier to find and use."}</li></ul><p className="mt-6">The value isn&apos;t simply in using AI. It&apos;s in identifying where it can save time, improve consistency or help you make better decisions.</p>
              
            </section>
            <section aria-labelledby="ai-section-1" className="mt-14">
              <h2 id="ai-section-1" className="text-3xl font-medium tracking-tight text-studio-text">{"Is your business ready to be discovered through AI?"}</h2>
              <div className="mt-5"><p>{"Customers are increasingly using AI alongside traditional search engines and social media to research businesses, compare services and explore their options."}</p>
              <p className="mt-6">{"A website, Google Business Profile, genuine customer reviews and accurate business listings remain important. However, there are also new opportunities for businesses to establish a presence within AI platforms themselves."}</p>
              <p className="mt-6">{"One recent development is OpenAI's Business Hub."}</p></div>
              
              
            </section>
            <section aria-labelledby="ai-section-2" className="mt-14">
              <h2 id="ai-section-2" className="text-3xl font-medium tracking-tight text-studio-text">{"Introducing ChatGPT Business Hub"}</h2>
              <div className="mt-5"><p>{"OpenAI has introduced Business Hub, which allows eligible businesses to establish and manage their business presence in ChatGPT."}</p>
              <p className="mt-6">{"One of its features is the ability to create a business-specific AI assistant that customers can interact with."}</p>
              <p className="mt-6">{"Rather than relying entirely on a traditional website or a static list of frequently asked questions, customers can have a conversation about the business, its services and their individual requirements."}</p>
              <p className="mt-6">{"Businesses can provide information about their services and configure how their assistant communicates, responds to questions and directs customers towards appropriate next steps."}</p>
              <p className="mt-6">{"These assistants can also be shared through direct links, making them accessible from websites, social media and email communications."}</p></div>
              
              
            </section>
            <section aria-labelledby="ai-section-3" className="mt-14">
              <h2 id="ai-section-3" className="text-3xl font-medium tracking-tight text-studio-text">{"Putting it into practice at Blackburn Studio"}</h2>
              <div className="mt-5"><p>{"I've recently configured and launched a business AI assistant for Blackburn Studio."}</p>
              <p className="mt-6">{"I wanted it to do more than simply explain the services we offer."}</p>
              <p className="mt-6">{"One of the most important aspects of my approach to working with businesses is understanding what they actually need before recommending a solution. I wanted our AI assistant to reflect that same philosophy."}</p>
              <p className="mt-6">{"For example, if a local tradesperson asks whether they need a website, the assistant shouldn't automatically recommend building one."}</p>
              <p className="mt-6">{"Instead, it should consider how the business currently attracts customers, whether it has enough work, how enquiries are managed and whether improvements to its Google Business Profile or existing processes might deliver greater value."}</p>
              <p className="mt-6">{"Similarly, if a business owner is struggling to keep up with administration as their business grows, the assistant should explore their existing processes and systems before suggesting new software or automation."}</p>
              <p className="mt-6">{"The aim is to help potential customers have a useful initial conversation, understand their options and identify what might be worth exploring further."}</p></div>
              
              {businessAgentUrl && <aside className="mt-8 border-l-2 border-[#b9955a] bg-studio-surface p-6"><p>Try it for yourself:</p><BusinessAgentLink placement="ai-article" className="mt-3 inline-flex items-center gap-2 font-medium underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-current">Chat with the Blackburn Studio AI assistant</BusinessAgentLink><p className="mt-3 text-sm">Opens in ChatGPT. Individual conversations are not shared with Blackburn Studio.</p></aside>}
            </section>
            <section aria-labelledby="ai-section-4" className="mt-14">
              <h2 id="ai-section-4" className="text-3xl font-medium tracking-tight text-studio-text">{"Creating an assistant is only the beginning"}</h2>
              <div className="mt-5"><p>{"Setting up an AI assistant is relatively straightforward. Creating one that accurately represents your business requires more thought."}</p>
              <p className="mt-6">{"It needs to understand what your business does, how you communicate with customers, what makes your approach different and where the boundaries of its responsibilities lie."}</p>
              <p className="mt-6">{"For Blackburn Studio, that involved reviewing the initial configuration, expanding its business knowledge, refining its instructions and testing it against realistic customer scenarios."}</p>
              <p className="mt-6">{"I tested how it responded to questions about website development, business growth, customer enquiries, booking systems, pricing, photography and customer confidentiality."}</p>
              <p className="mt-6">{"I also tested how it handled repeated requests for pricing and attempts to persuade it to make commitments it wasn't authorised to make."}</p>
              <p className="mt-6">{"These are important considerations. An AI assistant should support your business without creating unrealistic customer expectations, compromising confidential information or making commitments on your behalf."}</p></div>
              
              
            </section>
            <section aria-labelledby="ai-section-5" className="mt-14">
              <h2 id="ai-section-5" className="text-3xl font-medium tracking-tight text-studio-text">{"AI as part of your broader digital strategy"}</h2>
              <div className="mt-5"><p>{"A business AI assistant isn't necessarily something every business needs today."}</p>
              <p className="mt-6">{"It is another tool to consider alongside your website, business listings, social media, customer reviews and internal business systems."}</p>
              <p className="mt-6">{"The right approach depends on your customers, your objectives and how your business operates."}</p>
              <p className="mt-6">{"There may be greater value in using AI internally to reduce administrative work, improve communication or simplify a repetitive process before introducing a customer-facing assistant."}</p>
              <p className="mt-6">{"As with any technology, the starting point should be understanding the opportunity and deciding whether it is worth pursuing."}</p></div>
              
              
            </section>
            <section aria-labelledby="ai-section-6" className="mt-14">
              <h2 id="ai-section-6" className="text-3xl font-medium tracking-tight text-studio-text">{"How Blackburn Studio can help"}</h2>
              <div className="mt-5"><p>{"Blackburn Studio helps small businesses explore practical ways to make better use of technology, including AI."}</p>
              <p className="mt-6">{"This could involve identifying opportunities within existing business processes, improving digital visibility, configuring AI tools or establishing and testing a business-specific AI assistant through platforms such as ChatGPT Business Hub, where available."}</p>
              <p className="mt-6">{"My approach is to work with you to understand your business, identify where improvements could deliver genuine value and find a solution that suits your needs and budget."}</p>
              <p className="mt-6">{"If you're curious about what AI could do for your business but aren't sure where to start, I'm happy to have a conversation."}</p></div>
              
              
            </section>
            <p className="mt-8 font-medium text-studio-text">Practical digital solutions for real businesses.</p>
            <div className="mt-9 flex flex-wrap gap-3"><StudioButton href="/contact" variant="primary" tone="light">Contact Blackburn Studio</StudioButton><StudioButton href="/digital" variant="secondary" tone="light">Explore digital services</StudioButton></div>
          </div>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
