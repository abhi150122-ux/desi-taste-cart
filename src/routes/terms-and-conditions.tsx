import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, Container, Breadcrumbs } from "@/components/site-layout";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () => ({
    meta: [
      { title: "Terms of Service — Jain Desi and Pure" },
      {
        name: "description",
        content:
          "Read the terms that apply when using the Jain Desi and Pure website or mobile app.",
      },
      { property: "og:title", content: "Terms of Service — Jain Desi and Pure" },
      {
        property: "og:description",
        content: "Terms for using Jain Desi and Pure and placing grocery orders.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TermsOfServicePage,
});

function TermsOfServicePage() {
  return (
    <SiteLayout>
      <Container className="pb-12">
        <Breadcrumbs items={[{ label: "Terms of Service" }]} />
        <article className="mx-auto max-w-4xl rounded-3xl border bg-card p-5 sm:p-8 lg:p-10">
          <header className="border-b pb-6">
            <p className="text-sm font-semibold text-primary">Legal</p>
            <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Terms of Service</h1>
            <p className="mt-3 text-sm text-muted-foreground">Effective date: December 25, 2026</p>
            <p className="mt-5 text-sm leading-6 text-muted-foreground">
              These terms apply when you access or use the Jain Desi and Pure website or mobile
              application and when you place an order through either service.
            </p>
          </header>

          <div className="mt-8 space-y-8 text-sm leading-6 text-muted-foreground">
            <section>
              <h2 className="text-lg font-bold text-foreground">1. Accepting these terms</h2>
              <p className="mt-2">
                By using our website or app, creating an account, or placing an order, you agree to
                these terms and our{" "}
                <Link to="/privacy-policy" className="font-semibold text-primary hover:underline">
                  Privacy Policy
                </Link>
                . If you do not agree, do not use the ordering services.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-foreground">2. Accounts</h2>
              <p className="mt-2">
                Provide accurate account, contact, and delivery information and keep your sign-in
                credentials secure. You are responsible for activity through your account. Contact
                us promptly if you believe someone has accessed it without permission. You may
                request account deletion through our{" "}
                <Link to="/delete-account" className="font-semibold text-primary hover:underline">
                  account deletion page
                </Link>
                .
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-foreground">3. Products, prices, and orders</h2>
              <p className="mt-2">
                Product descriptions, images, prices, and availability are shown in the app or
                website and may change. Prices are displayed in Indian Rupees (₹); applicable
                delivery charges, taxes, and discounts are shown in the order summary before you
                place an order.
              </p>
              <p className="mt-2">
                Submitting an order is a request to purchase. An order is subject to product
                availability, delivery serviceability, and payment authorization where applicable.
                If we cannot fulfill an order or find a material pricing or listing error, we may
                contact you to correct or cancel it. If payment has already been collected for an
                order we cancel, the amount paid for that order will be refunded as applicable.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-foreground">4. Payment</h2>
              <p className="mt-2">
                Payment options available at checkout may include online methods processed through
                Razorpay and Cash on Delivery where enabled for your order. The available methods
                are shown at checkout and may change. Online payments are also subject to the
                payment provider’s terms. Do not share your payment credentials with us.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-foreground">5. Delivery</h2>
              <p className="mt-2">
                Delivery is available only to addresses and postal codes we can currently serve.
                Delivery charges and the estimated delivery details, when available, are shown
                during checkout. Estimates are not guarantees and may be affected by stock, service
                conditions, weather, or events outside our reasonable control. Please provide a
                complete address and a reachable phone number so delivery can be coordinated.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-foreground">
                6. Cancellations, returns, and refunds
              </h2>
              <p className="mt-2">
                If you need to cancel an order or report an incorrect, missing, or damaged item,
                contact customer support as soon as possible with your order details. An order may
                not be cancellable after it has been prepared or dispatched. Any eligible
                cancellation, return, or refund will be handled under the applicable policy shown
                for the order and applicable law. Where a refund is due, its processing may depend
                on your payment provider.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-foreground">7. Acceptable use</h2>
              <p className="mt-2">
                Use the app and website lawfully and do not interfere with their operation, attempt
                unauthorized access, submit false information, or use another person’s account
                without permission. We may restrict access where reasonably necessary to protect
                users, our services, or comply with law.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-foreground">
                8. Service availability and content
              </h2>
              <p className="mt-2">
                We work to keep our services and product information available and accurate, but
                access may occasionally be interrupted and errors may occur. Product images are
                illustrative; packaging or appearance may vary while the product remains materially
                as described. We may update, suspend, or discontinue features or listings.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-foreground">9. Third-party services</h2>
              <p className="mt-2">
                Some features rely on third-party services, including payment providers. Your use of
                those services may be subject to their own terms and privacy notices. We are not
                responsible for third-party services, except where applicable law provides
                otherwise.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-foreground">10. Liability</h2>
              <p className="mt-2">
                To the extent permitted by law, Jain Desi and Pure is not liable for indirect or
                consequential losses arising from temporary service interruption, delivery delay, or
                product unavailability beyond our reasonable control. These terms do not limit
                rights or remedies that cannot be excluded under applicable consumer-protection law.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-foreground">11. Changes to these terms</h2>
              <p className="mt-2">
                We may update these terms to reflect changes to our services or legal requirements.
                The current version will be published on this page with its effective date.
                Continued use after an update means you accept the updated terms, to the extent
                permitted by law.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-foreground">12. Governing law</h2>
              <p className="mt-2">
                These terms are governed by the laws of India. Disputes are subject to the
                jurisdiction of the competent courts in India, without limiting any consumer rights
                available under applicable law.
              </p>
            </section>

            <section className="rounded-2xl bg-secondary/60 p-5">
              <h2 className="text-lg font-bold text-foreground">13. Contact</h2>
              <p className="mt-2">
                For questions about these terms or an order, contact Jain Desi and Pure:
              </p>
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
