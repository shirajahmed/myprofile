import SiteHeader from "../components/SiteHeader";
import Link from "next/link";

export const metadata = {
  title: "Privacy Policy - Shiraj Ahmed's Portfolio & Tools",
  description: "Read the Privacy Policy for Shiraj Ahmed's portfolio website and online developer tools. Understand how your data is collected, used, and protected.",
  keywords: "privacy policy, data protection, data collection, usage data, personal information, online tools privacy, Shiraj Ahmed privacy",
  openGraph: {
    title: "Privacy Policy - Shiraj Ahmed's Portfolio & Tools",
    description:
      "Understand our data handling practices. Privacy Policy for Shiraj Ahmed's portfolio and free online developer tools.",
    url: "https://shirajahmed.com/privacy-policy",
    images: [
      {
        url: "https://shirajahmed.com/shirajahmed.png",
        width: 1200,
        height: 630,
        alt: "Privacy Policy",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@shirajahmed",
    title: "Privacy Policy - Shiraj Ahmed's Portfolio & Tools",
    description:
      "Your data privacy is important. Read the Privacy Policy for Shiraj Ahmed's website and online tools.",
    images: ["https://shirajahmed.com/shirajahmed.png"],
    creator: "@shirajahmed",
  },
  alternates: {
    canonical: "https://shirajahmed.com/privacy-policy",
  },
};

const jsonLdData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Privacy Policy",
  url: "https://shirajahmed.com/privacy-policy",
  description: "Official Privacy Policy for Shiraj Ahmed's portfolio website and online tools, detailing data practices and user rights.",
  publisher: {
    "@type": "Person",
    name: "Shiraj Ahmed",
  },
};

export default function PrivacyPolicy() {
  return (
    <>
      <SiteHeader />
      <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
        />
        <div className="max-w-4xl mx-auto">
          <div className="mb-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7c3aed] dark:text-[#a78bfa] hover:underline"
            >
              ← Back to Home
            </Link>
          </div>
          <div className="bg-white/85 dark:bg-[#131318]/85 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-200/80 dark:border-gray-700/80 text-gray-700 dark:text-gray-300">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2 tracking-tight">
              Privacy <span className="text-[#7c3aed] dark:text-[#a78bfa]">Policy</span>
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

            <div className="space-y-8 text-sm sm:text-base leading-relaxed">
              <section>
                <h2 className="text-xl font-semibold text-[#7c3aed] dark:text-[#a78bfa] mb-3">Information We Collect</h2>
                <div className="space-y-2.5">
                  <p><strong className="text-gray-900 dark:text-white">Personal Information:</strong> Name, email address, phone number when you contact us</p>
                  <p><strong className="text-gray-900 dark:text-white">Usage Data:</strong> IP address, browser type, device information, pages visited</p>
                  <p><strong className="text-gray-900 dark:text-white">Tool Data:</strong> Information processed by our online tools (not stored permanently)</p>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-[#7c3aed] dark:text-[#a78bfa] mb-3">How We Use Your Information</h2>
                <ul className="space-y-1.5 list-disc list-inside">
                  <li>Provide and maintain our website and tools</li>
                  <li>Respond to inquiries and support requests</li>
                  <li>Improve user experience and website functionality</li>
                  <li>Comply with legal obligations under Indian law</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-[#7c3aed] dark:text-[#a78bfa] mb-3">Data Storage &amp; Security</h2>
                <div className="space-y-2.5">
                  <p>Your data is processed and stored in accordance with Indian data protection laws including the Information Technology Act, 2000.</p>
                  <p>We implement industry-standard security measures to protect your information from unauthorized access, alteration, or disclosure.</p>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-[#7c3aed] dark:text-[#a78bfa] mb-3">Cookies &amp; Analytics</h2>
                <p>
                  We may use cookies and similar technologies to enhance your browsing experience and analyze website traffic. You can control cookie preferences through your browser settings.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-[#7c3aed] dark:text-[#a78bfa] mb-3">Your Rights</h2>
                <ul className="space-y-1.5 list-disc list-inside">
                  <li>Access and review your personal information</li>
                  <li>Request correction of inaccurate data</li>
                  <li>Request deletion of your personal information</li>
                  <li>Withdraw consent for data processing</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-[#7c3aed] dark:text-[#a78bfa] mb-3">Third-Party Services</h2>
                <p>
                  Our website may contain links to third-party services. We are not responsible for their privacy practices. Please review their privacy policies separately.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-[#7c3aed] dark:text-[#a78bfa] mb-3">Contact Us</h2>
                <div className="space-y-1.5">
                  <p>For privacy-related questions or requests:</p>
                  <p>Email: <a href="mailto:shirajahmedlaskar@gmail.com" className="text-[#7c3aed] dark:text-[#a78bfa] hover:underline">shirajahmedlaskar@gmail.com</a></p>
                  <p>Location: Assam, India</p>
                </div>
              </section>
            </div>

            <div className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-700/80">
              <p className="text-xs text-gray-500 text-center">
                © {new Date().getFullYear()} Shiraj Ahmed. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
