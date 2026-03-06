import { PageHero } from "@/components/page-hero";
import { DocsBulletList, DocsSection, DocsShell } from "@/components/docs-layout";
import { SectionShell } from "@/components/section-shell";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/content";

export const metadata = buildMetadata({
  title: "Terms and Conditions",
  description:
    "Review Viscion Technology Inc.'s placeholder terms and conditions covering account use, responsibilities, prohibited activities, and service access.",
  path: "/terms-and-conditions",
});

const toc = [
  { id: "introduction", label: "Introduction" },
  { id: "acceptance", label: "Acceptance of Terms" },
  { id: "responsibilities", label: "User Responsibilities" },
  { id: "account-usage", label: "Account Usage" },
  { id: "prohibited", label: "Prohibited Activities" },
  { id: "ip", label: "Intellectual Property" },
  { id: "liability", label: "Limitation of Liability" },
  { id: "termination", label: "Termination" },
  { id: "changes", label: "Changes to Terms" },
  { id: "contact", label: "Contact Information" },
];

export default function TermsAndConditionsPage() {
  return (
    <main id="top">
      <PageHero
        eyebrow="Legal"
        title="Terms and Conditions"
        description="This placeholder terms page is structured like a production legal document so it can be replaced later with final approved content without changing the page design."
        primaryCta="/contact"
        secondaryCta="/privacy-policy"
      />
      <SectionShell className="bg-white dark:bg-slate-950">
        <DocsShell
          toc={toc}
          title="Terms overview"
          description="These sections explain the current placeholder rules for using the platform, maintaining an account, and engaging with Viscion-managed digital services."
        >
          <DocsSection id="introduction" title="Introduction">
            <p>
              These Terms and Conditions are placeholder legal content for the current version of the application operated by {siteConfig.name}. They are intended to demonstrate document structure, readability, and page layout while official counsel-reviewed language is still being prepared.
            </p>
            <p>
              Until final text is published, this page should be treated as system-generated sample content that mirrors the form and tone of a production-ready SaaS agreement. The final version may expand, remove, or reorganize sections without notice.
            </p>
          </DocsSection>

          <DocsSection id="acceptance" title="Acceptance of Terms">
            <p>
              By accessing, browsing, or using the platform, users acknowledge that they have read and understood these placeholder terms and agree to comply with the operational rules presented on this page. Continued use of the application indicates acceptance of any updates later published in this area.
            </p>
            <p>
              If a user does not agree with these terms, that user should discontinue platform access and contact the application administrator or support contact listed below for clarification.
            </p>
          </DocsSection>

          <DocsSection id="responsibilities" title="User Responsibilities">
            <p>Users are expected to use the application in a lawful, responsible, and cooperative manner.</p>
            <DocsBulletList
              items={[
                "Provide accurate registration and profile information when creating or updating an account.",
                "Maintain the security of login credentials and prevent unauthorized use of account access.",
                "Use the platform only for legitimate operational, administrative, or informational purposes.",
                "Promptly report suspected misuse, data issues, or access problems to the appropriate support channel.",
              ]}
            />
          </DocsSection>

          <DocsSection id="account-usage" title="Account Usage">
            <p>
              User accounts are intended only for the individual or organization authorized to hold them. Account owners remain responsible for all activity performed through their credentials, including actions taken by delegated staff members, collaborators, or approved administrators.
            </p>
            <p>
              The platform may require account verification steps, password resets, or temporary access restrictions in order to maintain service integrity, improve operational security, or address suspected suspicious behavior.
            </p>
          </DocsSection>

          <DocsSection id="prohibited" title="Prohibited Activities">
            <p>The following activities are not allowed within the application environment:</p>
            <DocsBulletList
              items={[
                "Attempting to gain unauthorized access to data, systems, APIs, or user accounts.",
                "Uploading malicious code, disruptive content, or material intended to interfere with service performance.",
                "Using the platform to violate applicable laws, third-party rights, or internal organizational policies.",
                "Reverse engineering, automated scraping, or misuse of platform outputs beyond authorized use cases.",
              ]}
            />
          </DocsSection>

          <DocsSection id="ip" title="Intellectual Property">
            <p>
              Unless otherwise specified in a separate written agreement, the application interface, branding, design system, documentation structure, and platform materials remain the property of {siteConfig.name} or its licensors. Users are granted a limited, revocable, non-transferable right to access the platform only for its intended purpose.
            </p>
            <p>
              Placeholder documents, generated examples, visual components, and system prompts may be replaced over time, but ownership of the surrounding product presentation, framework, and system design remains reserved.
            </p>
          </DocsSection>

          <DocsSection id="liability" title="Limitation of Liability">
            <p>
              This platform is currently presented with placeholder legal content and sample operational text. To the extent permitted by law, {siteConfig.name} will not be liable for indirect, incidental, consequential, or special damages arising from the use of the platform, interruption of access, inaccurate placeholder content, or reliance on non-final legal wording.
            </p>
            <p>
              Users remain responsible for validating official business, legal, or compliance requirements before relying on any placeholder information published in the application.
            </p>
          </DocsSection>

          <DocsSection id="termination" title="Termination">
            <p>
              Access to the application may be suspended or terminated if a user violates these terms, creates security risk, disrupts service delivery, or uses the platform in a way that harms the interests of the service operator or other users.
            </p>
            <p>
              Termination may include disabling account access, removing stored content where appropriate, or limiting future use of the platform until an internal review is completed.
            </p>
          </DocsSection>

          <DocsSection id="changes" title="Changes to Terms">
            <p>
              These terms may be revised to reflect updated legal requirements, product changes, operational policies, or finalized legal drafting. The effective version will be the one posted on this page at the time of access.
            </p>
            <p>
              Where practical, material changes may also be reflected through in-app notices, release notes, or direct communication to account holders.
            </p>
          </DocsSection>

          <DocsSection id="contact" title="Contact Information">
            <p>
              For questions about these placeholder terms, users may contact {siteConfig.name} through the details below. These contact details can remain unchanged when final legal content is added later.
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
