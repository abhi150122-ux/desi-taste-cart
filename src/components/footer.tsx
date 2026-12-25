import { Link } from "@tanstack/react-router";
import { Mail, MessageCircle } from "lucide-react";

const pageLinks = [
  { label: "About Us", href: "/#about" },
  {
    label: "Contact Us",
    href: "https://wa.me/919953546362?text=Hello%2C%20I%20have%20a%20question%20about%20Jain%20Desi%20and%20Pure.",
  },
  {
    label: "Privacy Policy",
    href: "/privacy-policy",
  },
  {
    label: "Request Account Deletion",
    href: "/delete-account",
  },
  {
    label: "Terms & Conditions",
    href: "/terms-and-conditions",
  },
  {
    label: "Shipping Policy",
    href: "mailto:care@jaindesiandpure.in?subject=Shipping%20Policy%20enquiry",
  },
  {
    label: "Refund Policy",
    href: "mailto:care@jaindesiandpure.in?subject=Refund%20Policy%20enquiry",
  },
  { label: "FAQs", href: "mailto:care@jaindesiandpure.in?subject=Frequently%20Asked%20Questions" },
];

export function Footer() {
  return (
    <footer className="mt-12 border-t border-accent/25 bg-secondary/60">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-xl font-bold text-primary">Jain Desi and Pure</p>
          <p className="mt-1 text-sm text-accent-foreground/80 italic">
            Pure Desi Taste, Naturally Better
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            Cold pressed oils, desi ghee, unpolished dals, stone ground attas and traditional Indian
            foods — sourced honestly and packed fresh.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold tracking-wide uppercase">Company</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {pageLinks.map((l) => (
              <li key={l.label}>
                {l.href === "/privacy-policy" ||
                l.href === "/delete-account" ||
                l.href === "/terms-and-conditions" ? (
                  <Link
                    to={
                      l.href === "/privacy-policy"
                        ? "/privacy-policy"
                        : l.href === "/delete-account"
                          ? "/delete-account"
                          : "/terms-and-conditions"
                    }
                    className="hover:text-primary"
                  >
                    {l.label}
                  </Link>
                ) : l.href.startsWith("/") ? (
                  <Link to="/" hash="about" className="hover:text-primary">
                    {l.label}
                  </Link>
                ) : (
                  <a
                    href={l.href}
                    target={l.href.startsWith("https://") ? "_blank" : undefined}
                    rel={l.href.startsWith("https://") ? "noreferrer" : undefined}
                    className="hover:text-primary"
                  >
                    {l.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold tracking-wide uppercase">Customer Support</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <MessageCircle className="size-4 text-primary" />
              <a
                href="https://wa.me/919953546362"
                target="_blank"
                rel="noreferrer"
                className="hover:text-primary"
              >
                WhatsApp: +91 99535 46362
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4 text-primary" />
              <a href="mailto:care@jaindesiandpure.in" className="hover:text-primary">
                care@jaindesiandpure.in
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold tracking-wide uppercase">Get in touch</h3>
          <p className="mt-4 text-sm text-muted-foreground">
            Message us on WhatsApp or email our customer care team for help with products and
            orders.
          </p>
          <p className="mt-4 text-xs text-muted-foreground">
            Delivering across India · Mon–Sat, 8 AM to 9 PM
          </p>
        </div>
      </div>
      <div className="border-t border-accent/20 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Jain Desi and Pure. All rights reserved.
      </div>
    </footer>
  );
}
