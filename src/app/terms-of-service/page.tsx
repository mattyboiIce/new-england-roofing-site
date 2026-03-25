import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for New England Roofing & Home Repair LLC. Review the terms governing use of our website and services.",
  alternates: {
    canonical: "https://www.newenglandroofingct.com/terms-of-service",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const COMPANY_NAME = "New England Roofing & Home Repair LLC";
const EMAIL = "info@newenglandroofingct.com";
const PHONE = "203-795-3947";
const DATE = "March 25, 2026";
const STATE = "Connecticut";
const COUNTY = "New Haven County";
const ADDRESS = "284 Racebrook Road, Orange, CT 06477";
const SERVICES_LIST =
  "roofing, siding, gutters, windows, exterior painting, chimney repair, storm damage restoration, insurance claims assistance, and interior remodeling services";
const SERVICE_AREA = "Connecticut";

export default function TermsOfServicePage() {
  return (
    <>
      <section className="py-20 sm:py-28 bg-dark">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-heading text-sm font-bold uppercase tracking-widest text-primary mb-3">
            Legal
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
            Terms of Service
          </h1>
          <p className="mt-4 font-body text-sm text-gray-500">
            Last updated: {DATE}
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-black">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose-custom">
          <p>
            Welcome to {COMPANY_NAME}. By accessing or using our website and our services (collectively, the &ldquo;Services&rdquo;), you agree to be bound by these Terms of Service (&ldquo;Terms&rdquo;) and our <a href="/privacy-policy">Privacy Policy</a>, which is incorporated herein by reference. If you do not agree to these Terms or our Privacy Policy, please do not use our Services.
          </p>

          <h2>1. Services Overview</h2>
          <p>
            {COMPANY_NAME} provides {SERVICES_LIST} to residential and commercial customers in {SERVICE_AREA}. Our website provides information about our services, allows you to request estimates, schedule appointments, and communicate with our team.
          </p>

          <h2>2. Eligibility</h2>
          <p>
            You must be at least 18 years old to use our Services or enter into any agreement with {COMPANY_NAME}. By using our Services, you represent and warrant that you are at least 18 years of age and have the legal capacity to enter into these Terms.
          </p>

          <h2>3. Estimates and Pricing</h2>
          <ul>
            <li>All estimates provided through our website or in-person consultations are non-binding and subject to change based on actual project conditions.</li>
            <li>Final pricing will be outlined in a written contract or proposal before work begins.</li>
            <li>We reserve the right to adjust pricing if unforeseen conditions are discovered during the course of work (e.g., hidden structural damage, code violations).</li>
            <li>Promotional offers and financing options are subject to eligibility requirements and may change without notice.</li>
          </ul>

          <h2>4. Service Agreements</h2>
          <p>
            Work performed by {COMPANY_NAME} is governed by a separate written service agreement or contract specific to your project. These Terms of Service govern your use of our website and digital services, while the project-specific contract governs the scope, cost, timeline, and warranty of physical work performed.
          </p>

          <h2>5. Intellectual Property</h2>
          <p>
            All content on this website &mdash; including text, images, graphics, logos, and design &mdash; is the property of {COMPANY_NAME} or its licensors and is protected by applicable copyright and trademark laws. You may not reproduce, distribute, modify, or create derivative works from any content on this site without our prior written consent.
          </p>

          <h2>6. User Conduct</h2>
          <p>When using our Services, you agree not to:</p>
          <ul>
            <li>Provide false, misleading, or inaccurate information.</li>
            <li>Use the Services for any unlawful purpose or in violation of these Terms.</li>
            <li>Attempt to interfere with, compromise, or disrupt the Services or servers.</li>
            <li>Scrape, harvest, or collect information from the website without authorization.</li>
            <li>Impersonate any person or entity or misrepresent your affiliation.</li>
          </ul>

          <h2>7. Warranties and Guarantees</h2>
          <p>
            Warranties on roofing and home repair work are specified in your individual service agreement. Manufacturer warranties on materials are provided by the respective manufacturers and are subject to their terms and conditions. {COMPANY_NAME} makes no additional warranties beyond what is stated in writing in your project contract.
          </p>

          <h2>8. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by law, {COMPANY_NAME} shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our website or Services. Our total liability for any claim arising from or related to these Terms shall not exceed the amount paid by you to {COMPANY_NAME} for the specific services giving rise to the claim.
          </p>

          <h2>9. Indemnification</h2>
          <p>
            You agree to indemnify, defend, and hold harmless {COMPANY_NAME}, its officers, directors, employees, and agents from any claims, damages, losses, liabilities, and expenses (including reasonable attorneys&apos; fees) arising from your use of the Services or your violation of these Terms.
          </p>

          <h2>10. SMS and Automated Communications</h2>
          <p>
            By submitting your phone number through any form on our website, you expressly consent to receive automated text messages (SMS/MMS), prerecorded voice messages, and autodialed calls from {COMPANY_NAME} and its authorized partners regarding your inquiry, appointment reminders, service updates, and promotional offers.
          </p>
          <ul>
            <li><strong>Message Frequency:</strong> Message frequency varies. You may receive up to 10 messages per month depending on your interactions with our Services.</li>
            <li><strong>Message and Data Rates:</strong> Standard message and data rates may apply. Check with your wireless carrier for details about your messaging plan.</li>
            <li><strong>Opt-Out:</strong> You may opt out of receiving text messages at any time by replying STOP to any message you receive from us. After opting out, you will receive a one-time confirmation message. You may also opt out by emailing <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or calling <a href={`tel:${PHONE.replace(/-/g, "")}`}>{PHONE}</a>.</li>
            <li><strong>Help:</strong> For assistance, reply HELP to any text message or contact us at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</li>
            <li><strong>Consent Not Required:</strong> Consent to receive automated messages is not a condition of purchasing any goods or services from {COMPANY_NAME}.</li>
            <li><strong>Supported Carriers:</strong> Compatible with most major U.S. wireless carriers. Carriers are not liable for delayed or undelivered messages.</li>
          </ul>
          <p>
            For full details on how we collect, use, and protect your personal information, including your phone number, please see our <a href="/privacy-policy">Privacy Policy</a>.
          </p>

          <h2>11. Third-Party Links</h2>
          <p>
            Our website may contain links to third-party websites or services. We are not responsible for the content, privacy policies, or practices of any third-party sites. Accessing third-party links is at your own risk.
          </p>

          <h2>12. Privacy Policy</h2>
          <p>
            Your use of our Services is also governed by our <a href="/privacy-policy">Privacy Policy</a>, which describes how we collect, use, store, and share your personal information, including data collected through forms, cookies, and third-party tools. By using our Services, you acknowledge that you have read and understood our Privacy Policy.
          </p>

          <h2>13. Governing Law</h2>
          <p>
            These Terms are governed by and construed in accordance with the laws of the State of {STATE}, without regard to its conflict of law principles. Any disputes arising under these Terms shall be subject to the exclusive jurisdiction of the courts located in {COUNTY}, {STATE}.
          </p>

          <h2>14. Changes to These Terms</h2>
          <p>
            We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting to our website. Your continued use of the Services after any changes constitutes your acceptance of the updated Terms.
          </p>

          <h2>15. Contact Us</h2>
          <p>If you have any questions about these Terms of Service, please contact us:</p>
          <p>
            {COMPANY_NAME}<br />
            {ADDRESS}<br />
            Phone: <a href={`tel:${PHONE.replace(/-/g, "")}`}>{PHONE}</a><br />
            Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        </div>
      </section>
    </>
  );
}
