import { PageHero } from "@/components/page-hero";
import { DocsBulletList, DocsSection, DocsShell } from "@/components/docs-layout";
import { SectionShell } from "@/components/section-shell";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/content";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "Review Viscion Technology Inc.'s placeholder privacy policy covering data collection, use, retention, cookies, and user rights.",
  path: "/privacy-policy",
});

const toc = [
  { id: "introduction", label: "Introduction" },
  { id: "collection", label: "Information We Collect" },
  { id: "usage", label: "How We Use Information" },
  { id: "security", label: "Data Storage and Security" },
  { id: "sharing", label: "Sharing of Information" },
  { id: "cookies", label: "Cookies and Tracking" },
  { id: "rights", label: "User Rights" },
  { id: "retention", label: "Data Retention" },
  { id: "changes", label: "Changes to Privacy Policy" },
  { id: "contact", label: "Contact Information" },
];

export default function PrivacyPolicyPage() {
  return (
    <main id="top">
      <PageHero
        eyebrow="Privacy"
        title="Privacy Policy"
        description="This placeholder privacy policy is designed to read like a production SaaS privacy page while remaining easy to replace when final approved content is ready."
        primaryCta="/contact"
        secondaryCta="/terms-and-conditions"
      />
      <SectionShell className="bg-white dark:bg-slate-950">
        <DocsShell
          toc={toc}
          title="Privacy overview"
          description="These sections explain the current placeholder approach to collection, storage, use, and protection of information associated with the platform."
        >
          <DocsSection id="introduction" title="Introduction">
            <p>
              This Privacy Policy is placeholder content for the application operated by {siteConfig.name}. It is intended to provide a professional structure for data-handling disclosures until the final policy language has been approved and published.
            </p>
            <p>
              The content below reflects common SaaS privacy sections, including collection, usage, retention, and user rights, but should not yet be treated as finalized legal guidance.
            </p>
          </DocsSection>

          <DocsSection id="collection" title="Information We Collect">
            <p>The platform may collect information directly from users, automatically through usage patterns, or from integrated services approved by the account owner.</p>
            <DocsBulletList
              items={[
                "Profile and registration details such as name, email address, organization, and account credentials.",
                "System and activity information such as sign-in events, device metadata, browser type, and usage timestamps.",
                "Operational content submitted through forms, dashboards, settings pages, or uploaded records.",
                "Support and communication details provided when users send inquiries, feedback, or service requests.",
              ]}
            />
          </DocsSection>

          <DocsSection id="usage" title="How We Use Information">
            <p>Collected information may be used to operate, secure, improve, and support the platform.</p>
            <DocsBulletList
              items={[
                "Authenticate users and provide access to the appropriate features and account areas.",
                "Respond to support requests, resolve technical issues, and improve platform reliability.",
                "Analyze product usage to identify performance issues, usability concerns, and opportunities for enhancement.",
                "Communicate important updates, service notices, onboarding guidance, or compliance-related messages.",
              ]}
            />
          </DocsSection>

          <DocsSection id="security" title="Data Storage and Security">
            <p>
              Placeholder operational processes may include secure hosting environments, credential protection measures, access controls, and internal review procedures designed to reduce unauthorized access and accidental disclosure.
            </p>
            <p>
              While commercially reasonable safeguards may be used, no storage environment or transmission method can be guaranteed as completely secure. Users should also protect their own credentials and devices when accessing the service.
            </p>
          </DocsSection>

          <DocsSection id="sharing" title="Sharing of Information">
            <p>
              Information may be shared only where reasonably necessary for platform operations, legal compliance, service delivery, or approved integrations. This placeholder page assumes a limited-sharing approach consistent with business software platforms.
            </p>
            <p>
              Data may be shared with hosting providers, analytics tools, support providers, or legal authorities where required, subject to final policy language and applicable law.
            </p>
          </DocsSection>

          <DocsSection id="cookies" title="Cookies and Tracking">
            <p>
              The platform may use cookies or similar technologies to maintain session continuity, remember user preferences, measure usage patterns, and support performance optimization.
            </p>
            <p>
              Final cookie disclosures may later distinguish between essential cookies, analytics cookies, and optional preference tools depending on the production environment and compliance requirements.
            </p>
          </DocsSection>

          <DocsSection id="rights" title="User Rights">
            <p>Depending on the user&apos;s location and applicable law, users may have rights relating to their personal information.</p>
            <DocsBulletList
              items={[
                "Request access to information associated with their account.",
                "Request correction of inaccurate or incomplete profile data.",
                "Request deletion of eligible information, subject to operational or legal retention requirements.",
                "Raise concerns about how personal information is handled or processed within the platform.",
              ]}
            />
          </DocsSection>

          <DocsSection id="retention" title="Data Retention">
            <p>
              Information may be retained for as long as needed to operate the service, satisfy legal requirements, resolve disputes, maintain audit integrity, or support legitimate business records. Final retention periods will be defined in the official policy once approved.
            </p>
            <p>
              When data is no longer required, the platform operator may delete, anonymize, archive, or otherwise restrict access to it in accordance with internal policy and technical feasibility.
            </p>
          </DocsSection>

          <DocsSection id="changes" title="Changes to Privacy Policy">
            <p>
              This Privacy Policy may be updated to reflect system changes, regulatory developments, service integrations, or final legal review. The latest version posted on this page will supersede earlier placeholder content.
            </p>
            <p>
              Significant changes may also be communicated through email notices, release notes, or account-level notifications where appropriate.
            </p>
          </DocsSection>

          <DocsSection id="contact" title="Contact Information">
            <p>
              Questions about this placeholder privacy policy may be directed to {siteConfig.name}. The following details can remain active even after final legal text replaces this draft structure.
            </p>
            <DocsBulletList
              items={[
                `Email: ${siteConfig.email}`,
                `Phone: ${siteConfig.phone}`,
                `Address: ${siteConfig.address}`,
              ]}
            />
          </DocsSection>
        </DocsShell>
      </SectionShell>
    </main>
  );
}
