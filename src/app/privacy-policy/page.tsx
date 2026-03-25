import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for New England Roofing & Home Repair LLC. Learn how we collect, use, and protect your personal information.",
  alternates: {
    canonical: "https://www.newenglandroofingct.com/privacy-policy",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const COMPANY_NAME = "New England Roofing & Home Repair LLC";
const EMAIL = "info@newenglandroofingct.com";
const PHONE = "203-795-3947";
const SERVICES_DESCRIPTION = "roofing, home repair, and related services";
const DATE = "March 25, 2026";

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="py-20 sm:py-28 bg-dark">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-heading text-sm font-bold uppercase tracking-widest text-primary mb-3">
            Legal
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
            Privacy Policy
          </h1>
          <p className="mt-4 font-body text-sm text-gray-500">
            Last updated: {DATE}
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-black">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose-custom">
          <p>
            At {COMPANY_NAME}, along with our affiliates (&ldquo;{COMPANY_NAME}&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;), we prioritize your privacy and are dedicated to protecting the information you share with us. This document outlines how we handle the Personal Information collected through our website, applications, and services (referred to collectively as &ldquo;Services&rdquo;).
          </p>

          <h2>Collection of Personal Information</h2>
          <p>We gather Personal Information about you in the following ways:</p>

          <h3>Directly from You</h3>
          <p>When you create an account, use our Services, or communicate with us, we collect:</p>
          <ul>
            <li><strong>Account Information:</strong> Your name, contact details, account credentials, payment information, and transaction history.</li>
            <li><strong>Content:</strong> Personal Information in your inputs, uploads, or feedback to our Services.</li>
            <li><strong>Communication Information:</strong> If you contact us, we collect your name, contact details, and message contents.</li>
            <li><strong>Social Media Information:</strong> Interacting with our social media accounts may result in us collecting your contact details. The social media platforms may also provide us with aggregated user interaction data.</li>
          </ul>

          <h3>Automatically Collected Information</h3>
          <p>As you navigate and interact with our Services, we collect:</p>
          <ul>
            <li><strong>Technical Information:</strong> Browser/device data, IP addresses, usage patterns, and cookies to enhance your experience and improve our Services.</li>
            <li><strong>Analytics and Tracking Tools:</strong> We use third-party analytics services, including but not limited to Google Analytics, Google Tag Manager, and Meta (Facebook) Pixel, to collect information about how visitors use our website. These tools may use cookies, pixel tags, and similar technologies to collect data such as pages visited, time spent on pages, referral sources, and demographic information. This data helps us understand user behavior, measure advertising performance, and improve our Services.</li>
            <li><strong>Third-Party Embedded Services:</strong> Our website uses embedded forms and scheduling tools provided by third-party platforms (such as LeadConnector/GoHighLevel) to process form submissions and appointment bookings. These services may independently collect data as described in their own privacy policies.</li>
          </ul>

          <h2>Use of Personal Information</h2>
          <p>We use your Personal Information to:</p>
          <ul>
            <li>Deliver and improve our Services.</li>
            <li>Communicate with you about updates and offerings.</li>
            <li>Conduct research and prevent fraud.</li>
            <li>Comply with legal obligations and protect our rights.</li>
          </ul>

          <h2>Disclosure of Personal Information</h2>
          <p>We may share your Personal Information with:</p>
          <ul>
            <li><strong>Service Providers:</strong> To support our business operations and service delivery.</li>
            <li><strong>During Business Transfers:</strong> As part of mergers, acquisitions, or other business transitions.</li>
            <li><strong>For Legal Reasons:</strong> When necessary to comply with laws or protect our interests and safety.</li>
          </ul>

          <h2>Your Rights</h2>
          <p>Depending on your location, you may have certain statutory rights in relation to your Personal Information, including the right to:</p>
          <ul>
            <li>Access your Personal Information and information relating to how it is processed.</li>
            <li>Delete your Personal Information from our records.</li>
            <li>Rectify or update your Personal Information.</li>
            <li>Transfer your Personal Information to a third party (right to data portability).</li>
            <li>Restrict how we process your Personal Information.</li>
            <li>Withdraw your consent &mdash; where we rely on consent as the legal basis for processing &mdash; at any time.</li>
            <li>Object to how we process your Personal Information.</li>
          </ul>
          <p>
            You can exercise these rights by contacting {COMPANY_NAME} at{" "}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>

          <h2>Children&apos;s Privacy</h2>
          <p>
            Our Services do not target children under 13. We do not knowingly collect information from children under this age. We will investigate any notification and if appropriate, delete the Personal Information from our systems. If you are 13 or older, but under 18, you must have permission from your parent or guardian to use our Services.
          </p>

          <h2>Third-Party Websites</h2>
          <p>
            Our Services may link to external sites not governed by this Privacy Policy. We recommend reviewing their privacy policies independently.
          </p>

          <h2>Security and Retention</h2>
          <p>
            We employ measures to protect your Personal Information but cannot guarantee absolute security. We retain your data as necessary for service provision and compliance with legal obligations.
          </p>

          <h2>International Users</h2>
          <p>
            Your Personal Information may be processed and stored in the United States and other jurisdictions, under the legal bases outlined for our international operations.
          </p>

          <h2>Consent to Communication</h2>

          <p>
            <strong>Scope of Consent:</strong> By submitting your personal information on our website, including your name, telephone number, and email address, you expressly consent to receive communications from {COMPANY_NAME}, its subsidiaries, affiliates, and our authorized third-party partners via email, phone calls, text messages (SMS/MMS), and postal mail. These communications may include appointment confirmations, service updates, estimate follow-ups, and promotional offers.
          </p>
          <p>
            <strong>Automated Calls and Text Messages:</strong> You expressly consent to receive autodialed and prerecorded voice messages, as well as automated text messages (SMS/MMS), delivered to the phone number you provided. Message frequency varies and may include up to 10 messages per month. Standard message and data rates may apply. You are responsible for any charges from your wireless carrier. Consent to receive automated messages is not a condition of purchasing any goods or services.
          </p>
          <p>
            <strong>How to Opt Out of Text Messages:</strong> You may opt out of receiving text messages at any time by replying STOP to any message from {COMPANY_NAME}. After texting STOP, you will receive a one-time confirmation message and will no longer receive text messages from us unless you re-subscribe. You may also opt out by emailing <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or calling <a href={`tel:${PHONE.replace(/-/g, "")}`}>{PHONE}</a>. For help, reply HELP to any text message.
          </p>
          <p>
            <strong>How to Opt Out of Email:</strong> You may unsubscribe from marketing emails at any time by clicking the &ldquo;Unsubscribe&rdquo; link at the bottom of any email or by contacting us at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. Please note that you may still receive transactional emails related to active service agreements.
          </p>
          <p>
            <strong>Mobile Phone Number Sharing Policy:</strong> The mobile phone numbers you provide to {COMPANY_NAME} are used solely for communicating with you about your {SERVICES_DESCRIPTION}, estimates, appointments, and related updates. We do not sell, rent, share, or transfer your mobile phone number to third parties for their own marketing purposes. Your phone number will not be shared with any outside organization except as required to deliver the SMS/text message services you have consented to, or as required by law.
          </p>
          <p>
            <strong>Third-Party Communication:</strong> You agree that we may share certain personal information (such as your name and email address) with trusted third parties for them to contact you with relevant offers and services. However, this does not include your mobile phone number, which is protected under our Mobile Phone Number Sharing Policy above. All shared information will be handled in accordance with this Privacy Policy and applicable laws concerning data protection and privacy.
          </p>
          <p>
            <strong>Voluntary Nature of Consent:</strong> Providing your consent is completely voluntary, and you may withdraw your consent at any time using any of the methods described above. Opting out of communications will not affect any services currently being performed under a separate service agreement.
          </p>

          <h2>Data Protection and Privacy</h2>
          <p>
            <strong>Use of Information:</strong> We use the information you provide to tailor our communication with you, improving your experience with our products and services. We also use your information for internal analytics, market research, and compliance with legal obligations.
          </p>
          <p>
            <strong>Sharing and Disclosure:</strong> We do not sell your personal data. We only share your data with trusted third parties who adhere to our data protection standards or when required by law. Our third-party partners are obligated to protect your information and are prohibited from using your data for purposes other than those specified by {COMPANY_NAME}.
          </p>
          <p>
            <strong>Data Security:</strong> We are committed to keeping your personal data secure. We implement appropriate technical and organizational measures to protect against unauthorized or unlawful processing and against accidental loss, destruction, or damage.
          </p>
          <p>
            <strong>Rights of Individuals:</strong> You have rights regarding your personal data, including the right to access, correct, delete, or restrict the processing of your data. You also have the right to object to processing and the right to data portability. To exercise these rights, please contact us at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>

          <h2>Terms of Service</h2>
          <p>
            Your use of our Services is also governed by our Terms of Service. Please review the Terms of Service for additional information about your rights and obligations when using our website and Services, including our SMS and automated communications policy.
          </p>

          <h2>Policy Updates</h2>
          <p>
            We may periodically update this Privacy Policy. Changes will be posted on our website, along with the effective date.
          </p>

          <h2>Contact Us</h2>
          <p>
            For any questions or concerns regarding this policy, please reach out to our support team at{" "}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or call us at{" "}
            <a href={`tel:${PHONE.replace(/-/g, "")}`}>{PHONE}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
