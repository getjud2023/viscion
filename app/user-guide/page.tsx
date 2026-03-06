import { CircleAlert, Trash2, UserPlus } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { GuideCardGrid, GuideSteps } from "@/components/docs-layout";
import { SectionIntro, SectionShell } from "@/components/section-shell";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "User Guide",
  description:
    "Read the Viscion application user guide with placeholder onboarding instructions for account creation, account deletion, and core first-time-user actions.",
  path: "/user-guide",
});

const guideCards = [
  {
    id: "create-account",
    title: "Create Account Guide",
    description: "Follow a simple first-time-user setup flow from registration to dashboard access.",
    icon: UserPlus,
  },
  {
    id: "delete-account",
    title: "Delete Account Guide",
    description: "Review the permanent account deletion flow and the confirmation steps required before removal.",
    icon: Trash2,
  },
];

export default function UserGuidePage() {
  return (
    <main id="top">
      <PageHero
        eyebrow="Help Center"
        title="User Guide"
        description="This page acts as a central placeholder documentation hub so users can quickly understand common actions inside the application before the final help content is published."
        primaryCta="/contact"
        secondaryCta="/services"
      />
      <SectionShell className="bg-white dark:bg-slate-950">
        <SectionIntro
          eyebrow="Documentation"
          title="Simple, guided instructions for first-time and returning users"
          description="Each guide below links directly to a detailed instruction section on the same page, making it easy to scan the available help topics and jump straight to the right workflow."
        />
        <div className="mx-auto max-w-[90rem] space-y-8">
          <GuideCardGrid items={guideCards} />
          <div className="grid gap-6 lg:grid-cols-[0.32fr_0.68fr]">
            <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900/70">
              <p className="type-label text-brand">Guide notes</p>
              <div className="mt-5 space-y-4">
                <div className="flex gap-3 rounded-[1.4rem] border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
                  <CircleAlert className="mt-1 h-5 w-5 text-brand" />
                  <p className="type-body text-slate-600 dark:text-slate-300">
                    These instructions are placeholder documentation and may be updated once the official account flows are finalized.
                  </p>
                </div>
                <div className="flex gap-3 rounded-[1.4rem] border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
                  <CircleAlert className="mt-1 h-5 w-5 text-brand" />
                  <p className="type-body text-slate-600 dark:text-slate-300">
                    Section links are clickable and designed to work well on both desktop and mobile for quick in-page navigation.
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <GuideSteps
                id="create-account"
                title="Create Account Guide"
                description="Use this flow when a new user needs to register, verify access, and complete the initial setup before entering the main application dashboard."
                icon={UserPlus}
                steps={[
                  {
                    title: "Open the registration page",
                    body: "From the public landing experience or login screen, select the registration action that leads to the account creation form inside the app.",
                  },
                  {
                    title: "Enter your name, email, and password",
                    body: "Complete the required registration fields using accurate identity details and a password that meets the current platform security rules.",
                  },
                  {
                    title: "Verify your email address",
                    body: "After submitting the form, open the verification email sent by the platform and confirm the account through the provided verification action or link.",
                  },
                  {
                    title: "Complete profile setup",
                    body: "Once verification is complete, continue to the profile or onboarding area and fill in any required organization, role, or account preference details.",
                  },
                  {
                    title: "Access the dashboard",
                    body: "After setup is finished, sign in if needed and continue to the main dashboard or home workspace where application tools and account features become available.",
                  },
                ]}
              />

              <GuideSteps
                id="delete-account"
                title="Delete Account Guide"
                description="Use this guide when a user wants to permanently remove their account and no longer retain access to the application."
                icon={Trash2}
                steps={[
                  {
                    title: "Login to your account",
                    body: "Start by signing in with the account you intend to remove so the platform can verify identity and account ownership.",
                  },
                  {
                    title: "Navigate to Account Settings",
                    body: "Open the user menu, profile panel, or settings area, then look for the account management page where personal account controls are grouped.",
                  },
                  {
                    title: "Open the Security or Account section",
                    body: "Within settings, go to the section that contains high-impact account actions such as credential updates, security options, or deletion controls.",
                  },
                  {
                    title: "Click Delete Account",
                    body: "Select the delete or deactivate action and review the confirmation messaging presented by the application before continuing.",
                  },
                  {
                    title: "Confirm deletion",
                    body: "Complete the final confirmation step, which may include re-entering your password, approving a modal prompt, or acknowledging the irreversible outcome.",
                  },
                ]}
                note="Account deletion should be treated as permanent. Once confirmed, user access, associated profile data, and application content tied to that account may no longer be recoverable except where retention is required by policy or law."
              />
            </div>
          </div>
        </div>
      </SectionShell>
    </main>
  );
}
