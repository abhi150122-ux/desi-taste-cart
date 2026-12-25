import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import { SiteLayout, Container, Breadcrumbs } from "@/components/site-layout";

const deletionRequestEmail =
  "mailto:care@jaindesiandpure.in?subject=Request%20for%20account%20and%20data%20deletion&body=Please%20delete%20my%20Jain%20Desi%20and%20Pure%20account%20and%20associated%20personal%20data.%0A%0AFull%20name%3A%20%0AAccount%20email%3A%20%0APhone%20number%20associated%20with%20the%20account%20(optional)%3A%20";

export const Route = createFileRoute("/delete-account")({
  head: () => ({
    meta: [
      { title: "Request Account Deletion — Jain Desi and Pure" },
      {
        name: "description",
        content:
          "Request deletion of your Jain Desi and Pure account and associated personal data.",
      },
      { property: "og:title", content: "Request Account Deletion — Jain Desi and Pure" },
      {
        property: "og:description",
        content: "Learn how to request deletion of your account and associated personal data.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DeleteAccountPage,
});

function DeleteAccountPage() {
  return (
    <SiteLayout>
      <Container className="pb-12">
        <Breadcrumbs items={[{ label: "Request Account Deletion" }]} />
        <article className="mx-auto max-w-3xl rounded-3xl border bg-card p-5 sm:p-8 lg:p-10">
          <header className="border-b pb-6">
            <p className="text-sm font-semibold text-primary">Account &amp; Privacy</p>
            <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Request account deletion</h1>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              You can request deletion of your Jain Desi and Pure account and associated personal
              data by contacting our support team.
            </p>
          </header>

          <div className="mt-8 space-y-6 text-sm leading-6 text-muted-foreground">
            <section>
              <h2 className="text-lg font-bold text-foreground">How to submit your request</h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5">
                <li>
                  Email us from the address associated with your account, if you can access it.
                </li>
                <li>
                  Include your full name and account email address. You may include the phone number
                  associated with the account to help us locate it.
                </li>
                <li>
                  We may contact you to verify your identity before processing the request. We will
                  confirm when the request has been reviewed.
                </li>
              </ol>
              <a
                href={deletionRequestEmail}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground hover:opacity-90"
              >
                <Mail className="size-4" />
                Email a deletion request
              </a>
              <p className="mt-3">
                Or email{" "}
                <a
                  href="mailto:care@jaindesiandpure.in"
                  className="font-semibold text-primary hover:underline"
                >
                  care@jaindesiandpure.in
                </a>{" "}
                with the subject “Request for account and data deletion”.
              </p>
            </section>

            <section className="rounded-2xl bg-secondary/60 p-5">
              <h2 className="text-lg font-bold text-foreground">What happens to your data</h2>
              <p className="mt-2">
                Once we verify and process your request, we will delete or anonymize your account
                and associated personal information where appropriate. We may retain limited records
                when required for legal, accounting, security, fraud-prevention, or
                dispute-resolution purposes, as described in our{" "}
                <Link to="/privacy-policy" className="font-semibold text-primary hover:underline">
                  Privacy Policy
                </Link>
                .
              </p>
              <p className="mt-2">
                Do not include your password, payment-card details, or other sensitive
                authentication information in your email. Sending a request does not immediately
                delete your account; please wait for our confirmation.
              </p>
            </section>
          </div>
        </article>
      </Container>
    </SiteLayout>
  );
}
