import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, Container, Breadcrumbs } from "@/components/site-layout";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Jain Desi and Pure" },
      {
        name: "description",
        content: "Learn how Jain Desi and Pure collects, uses, and protects your information.",
      },
      { property: "og:title", content: "Privacy Policy — Jain Desi and Pure" },
      {
        property: "og:description",
        content: "How Jain Desi and Pure handles information when you use our website.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <SiteLayout>
      <Container className="pb-12">
        <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
        <article className="mx-auto max-w-4xl rounded-3xl border bg-card p-5 sm:p-8 lg:p-10">
          <header className="border-b pb-6">
            <p className="text-sm font-semibold text-primary">Legal</p>
            <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Privacy Policy</h1>
            <p className="mt-3 text-sm text-muted-foreground">Effective date: December 25, 2026</p>
            <p className="mt-5 text-sm leading-6 text-muted-foreground">
              This policy explains how Jain Desi and Pure collects, uses, and shares information
              when you visit jaindesipure.co.in, create an account, or place an order.
            </p>
          </header>

          <div className="mt-8 space-y-8 text-sm leading-6 text-muted-foreground">
            <section>
              <h2 className="text-lg font-bold text-foreground">1. Information we collect</h2>
              <p className="mt-2">
                The information we handle depends on how you use the website. It may include:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  <strong className="text-foreground">Account details:</strong> name, email address,
                  phone number, and the password needed to secure your account. Passwords are stored
                  in hashed form, not as readable text.
                </li>
                <li>
                  <strong className="text-foreground">Order and delivery details:</strong> items and
                  quantities ordered, order and payment status, delivery address, and information
                  you provide when contacting customer support.
                </li>
                <li>
                  <strong className="text-foreground">Browser storage:</strong> essential sign-in,
                  cart, and account state may be kept in your browser’s local storage so the website
                  can provide those features.
                </li>
                <li>
                  <strong className="text-foreground">Technical information:</strong> our hosting
                  and security providers may process routine connection and diagnostic information
                  to operate and protect the website.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-foreground">2. How we use information</h2>
              <p className="mt-2">We use information as needed to:</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>create and secure accounts, and verify email addresses with one-time codes;</li>
                <li>accept, process, deliver, and provide updates about orders;</li>
                <li>take payment, provide customer support, and respond to requests;</li>
                <li>
                  maintain business records and help detect fraud, misuse, or security issues;
                </li>
                <li>operate, troubleshoot, and improve the website and its services; and</li>
                <li>meet applicable legal obligations.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-foreground">3. Location and delivery</h2>
              <p className="mt-2">
                If you have not saved a delivery address, your browser may ask for permission to
                access your device’s location to show a nearby locality or postal code. If you allow
                it, the browser sends coordinates to the OpenStreetMap Nominatim service to look up
                that location. We use the returned locality for display; you can deny or revoke
                location permission in your browser settings and enter or use a delivery address
                instead.
              </p>
              <p className="mt-2">
                A saved delivery address is used to fulfill your order and may be shared with the
                delivery personnel responsible for it.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-foreground">4. Payments</h2>
              <p className="mt-2">
                Online payments are processed through Razorpay. When you choose an online payment
                method, information needed to initiate and confirm the payment is shared with the
                payment provider. We receive payment and transaction status for order management.
                Payment providers handle payment credentials under their own privacy and security
                terms; do not send card or bank credentials to us by email or WhatsApp.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-foreground">5. When we share information</h2>
              <p className="mt-2">
                We do not sell your personal information. We share it only as reasonably needed to
                provide the service, including with:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>delivery personnel or partners who need delivery and contact details;</li>
                <li>Razorpay when you choose an online payment method;</li>
                <li>
                  email, hosting, security, and infrastructure providers that help operate the
                  website and deliver account or order communications;
                </li>
                <li>
                  OpenStreetMap Nominatim when you grant location permission and the website
                  requests a locality lookup; and
                </li>
                <li>
                  authorities or other parties when disclosure is required by law or needed to
                  protect rights, safety, and the security of our services.
                </li>
              </ul>
              <p className="mt-2">
                If you choose to contact us through WhatsApp, your conversation is also subject to
                WhatsApp’s terms and privacy practices.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-foreground">6. Cookies and browser storage</h2>
              <p className="mt-2">
                The website uses browser storage and, where needed, essential cookies to maintain
                sign-in, cart, and interface preferences. Clearing browser storage or blocking
                essential cookies may sign you out or affect these features. You can manage or clear
                browser data through your browser settings.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-foreground">7. Retention and deletion</h2>
              <p className="mt-2">
                We keep information for as long as reasonably necessary to operate your account,
                fulfill orders, provide support, maintain business records, resolve disputes,
                prevent misuse, and meet legal obligations. Some order or transaction records may
                need to be retained after an account is closed.
              </p>
              <p className="mt-2">
                To request access to, correction of, or deletion of your account information, visit
                our{" "}
                <Link to="/delete-account" className="font-semibold text-primary hover:underline">
                  account deletion request page
                </Link>{" "}
                or email{" "}
                <a
                  href="mailto:care@jaindesiandpure.in"
                  className="font-semibold text-primary hover:underline"
                >
                  care@jaindesiandpure.in
                </a>
                . We may ask you to verify your identity. We will delete or anonymize information
                where appropriate, subject to information we must retain for legal, accounting,
                security, or dispute-resolution purposes.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-foreground">8. Your choices</h2>
              <ul className="mt-2 list-disc space-y-2 pl-5">
                <li>Contact us to request access to or correction or deletion of your details.</li>
                <li>Use your browser settings to deny or withdraw location permission.</li>
                <li>
                  Clear browser storage, understanding that this may sign you out or clear cart
                  state.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-foreground">9. Security</h2>
              <p className="mt-2">
                We use reasonable safeguards designed to protect information. Website communications
                with our services use HTTPS, and account passwords are stored in hashed form. No
                online service or storage system can be guaranteed completely secure.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-foreground">10. Children’s privacy</h2>
              <p className="mt-2">
                Our website is not designed specifically for children, and we do not knowingly
                collect personal information directly from children. If you believe a child has
                provided us information, contact us so we can review the request.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-foreground">11. Third-party services</h2>
              <p className="mt-2">
                Links to payment, mapping, messaging, or other third-party services may take you
                outside our website. Those services handle information under their own policies;
                please review their terms before using them.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-foreground">12. Changes to this policy</h2>
              <p className="mt-2">
                We may update this policy when our services or information practices change. We will
                post the revised policy on this page and update its effective date.
              </p>
            </section>

            <section className="rounded-2xl bg-secondary/60 p-5">
              <h2 className="text-lg font-bold text-foreground">13. Contact us</h2>
              <p className="mt-2">For privacy questions or requests, contact Jain Desi and Pure:</p>
              <ul className="mt-3 space-y-2">
                <li>
                  Email:{" "}
                  <a
                    href="mailto:care@jaindesiandpure.in"
                    className="font-semibold text-primary hover:underline"
                  >
                    care@jaindesiandpure.in
                  </a>
                </li>
                <li>
                  WhatsApp:{" "}
                  <a
                    href="https://wa.me/919953546362"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-primary hover:underline"
                  >
                    +91 99535 46362
                  </a>
                </li>
              </ul>
            </section>
          </div>
        </article>
      </Container>
    </SiteLayout>
  );
}
