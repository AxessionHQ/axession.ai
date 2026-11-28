import { SOCIAL_IMAGE } from "@/content/site";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Rancada's warehouse, plant and freight operations services",
  openGraph: {
    title: "Privacy Policy | Rancada",
    description: "Privacy policy for Rancada's warehouse, plant and freight operations services",
    type: "website",
    url: "https://rancada.com/privacy",
    images: [{ ...SOCIAL_IMAGE, alt: "Rancada Privacy Policy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Rancada",
    description: "Privacy policy for Rancada's warehouse, plant and freight operations services",
    images: [SOCIAL_IMAGE.url],
  },
  alternates: {
    canonical: "https://rancada.com/privacy",
  },
};

const Privacy = () => {
  return (
    <>
      {/* Header Section */}
      <section className="bg-black text-white py-32 md:py-40 lg:py-48">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8">
              <span className="inline-block text-xs tracking-[0.3em] uppercase font-semibold text-gray-500">
                Legal
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight leading-[1.1] mb-6">
              Privacy Policy
            </h1>
            <p className="text-lg font-light text-gray-400">
              Last Updated: November 11, 2026
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="bg-white py-24 md:py-32 lg:py-40">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            
            {/* Introduction */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-light tracking-tight text-gray-900 mb-6">
                Introduction
              </h2>
              <div className="space-y-4 text-lg font-light text-gray-600 leading-relaxed">
                <p>
                  At Rancada, Inc. ("Rancada," "we," "us," or "our"), we recognize that privacy is of paramount importance and are committed to maintaining it. This Privacy Policy explains how we collect, use, disclose, and protect your personal and business information through our outsourced logistics operations services.
                </p>
                <p>
                  Rancada provides dedicated digital operations teams that handle freight auditing, dispatch management, exception handling, and document preparation for freight brokers, carriers, and shippers. Our service works through your existing communication channels (email, phone, messaging) and integrates with your Transportation Management System (TMS).
                </p>
                <p>
                  By using our Services, you acknowledge that you have read, understood, and agree to be bound by this Privacy Policy. If you do not agree with any part of this policy, please do not use our Services.
                </p>
              </div>
            </div>

            <div className="h-px bg-gray-200 my-16" />

            {/* 1. Information We Collect */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-light tracking-tight text-gray-900 mb-6">
                1. Information We Collect
              </h2>
              <div className="space-y-6 text-lg font-light text-gray-600 leading-relaxed">
                <p>
                  Rancada collects and processes the following categories of information to deliver our outsourced logistics operations services:
                </p>

                <div>
                  <p className="font-normal text-gray-900 mb-3">1.1 Account and Contact Information</p>
                  <ul className="space-y-2 pl-6">
                    <li className="flex items-start gap-3">
                      <span className="text-gray-400 mt-2">•</span>
                      <span>Company name, business registration details, and tax identification</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-gray-400 mt-2">•</span>
                      <span>Primary contact information (name, email address, phone number, business address)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-gray-400 mt-2">•</span>
                      <span>Escalation contacts and approvers for operational decisions</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-gray-400 mt-2">•</span>
                      <span>Billing and payment information</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="font-normal text-gray-900 mb-3">1.2 Operational and Business Data</p>
                  <ul className="space-y-2 pl-6">
                    <li className="flex items-start gap-3">
                      <span className="text-gray-400 mt-2">•</span>
                      <span>Email inbox contents (invoices, load tenders, carrier communications, dispatch requests)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-gray-400 mt-2">•</span>
                      <span>Carrier contracts, rate cards, and preferred carrier lists</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-gray-400 mt-2">•</span>
                      <span>Standard operating procedures, business rules, and decision thresholds</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-gray-400 mt-2">•</span>
                      <span>Load booking data, shipment details, and delivery information</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-gray-400 mt-2">•</span>
                      <span>Invoice details, freight charges, and billing discrepancies</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="font-normal text-gray-900 mb-3">1.3 TMS and System Integration Data</p>
                  <ul className="space-y-2 pl-6">
                    <li className="flex items-start gap-3">
                      <span className="text-gray-400 mt-2">•</span>
                      <span>Data accessed through your Transportation Management System (TMS) including McLeod, Rose Rocket, Turvo, MercuryGate, and others</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-gray-400 mt-2">•</span>
                      <span>Load records, shipment status, and delivery confirmations</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-gray-400 mt-2">•</span>
                      <span>Carrier information and performance history</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="font-normal text-gray-900 mb-3">1.4 Communication and Exception Data</p>
                  <ul className="space-y-2 pl-6">
                    <li className="flex items-start gap-3">
                      <span className="text-gray-400 mt-2">•</span>
                      <span>Email messages, phone call records, and messaging platform communications</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-gray-400 mt-2">•</span>
                      <span>Exception logs and resolution records (how we handled delays, disputes, or unusual situations)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-gray-400 mt-2">•</span>
                      <span>Customer support inquiries and correspondence</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="font-normal text-gray-900 mb-3">1.5 Knowledge and Learning Data</p>
                  <ul className="space-y-2 pl-6">
                    <li className="flex items-start gap-3">
                      <span className="text-gray-400 mt-2">•</span>
                      <span>Business rules and preferences you provide (e.g., "always use Carrier X for this lane")</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-gray-400 mt-2">•</span>
                      <span>Decisions and approvals you provide for escalated scenarios</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-gray-400 mt-2">•</span>
                      <span>Historical patterns and operational outcomes</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="h-px bg-gray-200 my-16" />

            {/* 2. Access and Permissions */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-light tracking-tight text-gray-900 mb-6">
                2. Access and Permissions
              </h2>
              <div className="space-y-4 text-lg font-light text-gray-600 leading-relaxed">
                <p>
                  To deliver our services, we require specific access to your business systems:
                </p>
                <ul className="space-y-3 pl-6">
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Email Inbox Access:</span> Read-only access to relevant email inboxes (e.g., Accounts Payable for invoice auditing, dispatch inbox for load management). We can optionally set up forwarding rules so we only see specific message types.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">TMS Integration:</span> Secure API access to your Transportation Management System to read load data and update records when tasks are completed</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Document Access:</span> Access to shared drives or document management systems where you store contracts, rate cards, and operating procedures</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Communication Channels:</span> Ability to send and receive emails, phone calls, and messages on your behalf through dedicated team member identities</span>
                  </li>
                </ul>
                <p>
                  You maintain full control over these permissions and can modify or revoke them at any time. All access is logged and auditable.
                </p>
              </div>
            </div>

            <div className="h-px bg-gray-200 my-16" />

            {/* 3. How We Use Your Information */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-light tracking-tight text-gray-900 mb-6">
                3. How We Use Your Information
              </h2>
              <div className="space-y-4 text-lg font-light text-gray-600 leading-relaxed">
                <p>
                  Rancada uses the information you provide for the following purposes:
                </p>
                <ul className="space-y-3 pl-6">
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Freight Audit and Recovery:</span> To review carrier invoices, identify billing errors and overpayments, and execute dispute resolution on your behalf</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Load Management and Dispatch:</span> To source carriers, negotiate rates, book loads, confirm shipments, and handle check calls</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Exception Handling:</span> To identify and resolve operational exceptions (late deliveries, carrier issues, documentation problems) proactively</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Document Preparation:</span> To prepare Letters of Credit, export documentation, and other compliance-required documents</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Knowledge Building:</span> To record business rules, decision patterns, and exception resolutions—improving automation and consistency over time</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Customer Support:</span> To respond to escalations, provide operational updates, and address service concerns</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Service Quality and Improvement:</span> To measure outcomes (recovered funds, time saved, errors prevented), provide reporting, and optimize our processes</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Compliance:</span> To comply with legal obligations, maintain audit trails, and enforce our service agreements</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="h-px bg-gray-200 my-16" />

            {/* 4. Sharing of Information */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-light tracking-tight text-gray-900 mb-6">
                4. Sharing of Information
              </h2>
              <div className="space-y-4 text-lg font-light text-gray-600 leading-relaxed">
                <p>
                  Your data is strictly confidential and only shared under specific circumstances:
                </p>
                <ul className="space-y-3 pl-6">
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Data Isolation:</span> Your operational data is completely siloed from all other clients. We do not share your invoices, business rules, or exception resolutions with any other company.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Service Providers:</span> With the subprocessors that assist with core operations: AWS (hosting and storage), Neon (database), Google Workspace (email), Twilio (SMS and calls), Anthropic (AI models), and Stripe (billing). All are bound by confidentiality agreements.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">TMS Integration Partners:</span> Shared only to the extent necessary to integrate with your chosen TMS system (e.g., when you authorize us to update load status in your system)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Aggregated Analytics:</span> We may analyze patterns across all clients (in aggregated, anonymized form) to improve our service quality and reporting—never to share competitive intelligence</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Legal Requirements:</span> In response to legal requests, court orders, or to comply with applicable laws and regulations</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Business Transfers:</span> In connection with mergers, acquisitions, or sale of assets, with appropriate confidentiality protections and notification to you</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">With Your Consent:</span> When you explicitly authorize us to share specific information</span>
                  </li>
                </ul>
                <p className="font-normal text-gray-900 mt-6">
                  We do not sell or rent your personal or business information to third parties for marketing purposes.
                </p>
              </div>
            </div>

            <div className="h-px bg-gray-200 my-16" />

            {/* 5. Data Security */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-light tracking-tight text-gray-900 mb-6">
                5. Data Security
              </h2>
              <div className="space-y-4 text-lg font-light text-gray-600 leading-relaxed">
                <p>
                  Security is foundational to how we operate. Your data is protected through multiple layers:
                </p>
                <ul className="space-y-2 pl-6">
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Data Isolation:</span> Each client's data is completely isolated from every other client in separate, secure environments</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Encryption:</span> All data is encrypted at rest and in transit using industry-standard protocols (AES-256, TLS 1.2+)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Immutable Audit Logs:</span> Every action we take on your behalf is logged immutably, providing a complete audit trail you can review at any time</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">SOC 2 Compliance:</span> We do not currently hold a SOC 2 report or other third-party audit report, and we will tell you when we do</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Access Controls:</span> Strict authentication and authorization controls limit who can access your data, even within Rancada</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Cloud Infrastructure:</span> Secure cloud infrastructure with automatic backups, redundancy, and disaster recovery</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Security Monitoring:</span> Continuous monitoring and regular security audits to detect and respond to threats</span>
                  </li>
                </ul>
                <p>
                  You maintain full control over your data and can pause or cancel our access at any time. While we implement industry-leading security practices, no system is 100% secure, and we recommend keeping your access credentials confidential.
                </p>
              </div>
            </div>

            <div className="h-px bg-gray-200 my-16" />

            {/* 6. Data Retention */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-light tracking-tight text-gray-900 mb-6">
                6. Data Retention
              </h2>
              <div className="space-y-4 text-lg font-light text-gray-600 leading-relaxed">
                <p>
                  We retain information for as long as necessary to serve you and comply with legal obligations:
                </p>
                <ul className="space-y-2 pl-6">
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Active Service Period:</span> During your subscription, we retain all operational data (invoices, load records, communications, exception logs) to deliver continuous service</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Audit and Compliance:</span> After service termination, we retain audit logs and transaction records for 7 years to comply with financial and regulatory requirements</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Dispute Resolution:</span> We retain data necessary to resolve any disputes or claims that may arise from our service</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Service Improvement:</span> Anonymized, aggregated patterns may be retained to improve our service quality</span>
                  </li>
                </ul>
                <p>
                  Upon account termination, your operational data (invoices, business rules, correspondence) will be securely deleted or anonymized within 90 days, unless retention is required by law. You can request expedited deletion of your data at any time.
                </p>
              </div>
            </div>

            <div className="h-px bg-gray-200 my-16" />

            {/* 7. Your Rights */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-light tracking-tight text-gray-900 mb-6">
                7. Your Privacy Rights
              </h2>
              <div className="space-y-4 text-lg font-light text-gray-600 leading-relaxed">
                <p>
                  Depending on your jurisdiction, you may have the following rights:
                </p>
                <ul className="space-y-3 pl-6">
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Access:</span> Request access to your personal information</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Correction:</span> Request correction of inaccurate or incomplete information</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Deletion:</span> Request deletion of your personal information</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Portability:</span> Request a copy of your data in a structured format</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Restriction:</span> Request limitation of processing of your information</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Objection:</span> Object to certain types of processing</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Consent Withdrawal:</span> Withdraw consent where processing is based on consent</span>
                  </li>
                </ul>
                <p>
                  To exercise these rights, please contact us at privacy@rancada.com. We will respond to your request within a reasonable timeframe and in accordance with applicable laws.
                </p>
              </div>
            </div>

            <div className="h-px bg-gray-200 my-16" />

            {/* 8. Cookies and Tracking */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-light tracking-tight text-gray-900 mb-6">
                8. Cookies and Tracking Technologies
              </h2>
              <div className="space-y-4 text-lg font-light text-gray-600 leading-relaxed">
                <p>
                  Our website and client portal use cookies and similar technologies to enhance your experience and improve our Services. These are used only for our website and client interface, not for tracking your logistics operations data.
                </p>
                <p>
                  Types of cookies we use include:
                </p>
                <ul className="space-y-2 pl-6 mt-3">
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Essential cookies:</span> Required for authentication and service operation</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Analytics cookies:</span> To understand how visitors use our website and improve it</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-gray-400 mt-2">•</span>
                    <span><span className="font-normal text-gray-900">Preference cookies:</span> To remember your settings and login information</span>
                  </li>
                </ul>
                <p className="mt-4">
                  You can manage cookie preferences through your browser settings, though disabling essential cookies may affect functionality.
                </p>
              </div>
            </div>

            <div className="h-px bg-gray-200 my-16" />

            {/* 9. International Data Transfers */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-light tracking-tight text-gray-900 mb-6">
                9. International Data Transfers
              </h2>
              <div className="space-y-4 text-lg font-light text-gray-600 leading-relaxed">
                <p>
                  Your information may be transferred to and processed in countries other than your country of residence. We ensure appropriate safeguards are in place to protect your information in accordance with this Privacy Policy and applicable laws.
                </p>
              </div>
            </div>

            <div className="h-px bg-gray-200 my-16" />

            {/* 10. Children's Privacy */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-light tracking-tight text-gray-900 mb-6">
                10. Children's Privacy
              </h2>
              <div className="space-y-4 text-lg font-light text-gray-600 leading-relaxed">
                <p>
                  Our Services are not intended for individuals under the age of 18. We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us immediately.
                </p>
              </div>
            </div>

            <div className="h-px bg-gray-200 my-16" />

            {/* 11. Floor Photos and Video (added for rancada.com/v2, design §11) */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-light tracking-tight text-gray-900 mb-6">
                11. Floor Photos and Video (Plant and Warehouse Clients)
              </h2>
              <div className="space-y-4 text-lg font-light text-gray-600 leading-relaxed">
                <p>
                  <span className="font-normal text-gray-900">What we collect:</span> photos and video captured at a
                  client&apos;s dock or floor as part of the Floor Truth Check or an ongoing engagement, which may
                  incidentally show workers.
                </p>
                <p>
                  <span className="font-normal text-gray-900">Why, and the legal basis:</span> to verify loads,
                  counts and claims, and, only where a client and site have given written consent, to build
                  consented data products for robotics and AI partners. The legal basis is our contract with the
                  client and, for any worker shown on camera, that worker&apos;s consent.
                </p>
                <p>
                  <span className="font-normal text-gray-900">De-identification:</span> faces and anything that
                  identifies a person or a trade secret are masked before any floor footage is used beyond the
                  immediate claim or count it was captured for.
                </p>
                <p>
                  <span className="font-normal text-gray-900">Retention:</span> floor photos and video are kept for
                  12 months by default, unless the client&apos;s contract with us sets a different period.
                </p>
                <p>
                  <span className="font-normal text-gray-900">Sharing with partners:</span> floor video is shared
                  with a robotics or AI partner, or used to train a model, only with the written consent of the
                  worker shown and the site, and the site shares in any resulting data revenue.
                </p>
                <p>
                  <span className="font-normal text-gray-900">Rights under the Data Privacy Act (RA 10173):</span>{" "}
                  workers and clients in the Philippines may access, correct, object to, or request deletion of
                  their personal data, and may withdraw consent at any time, subject to the limits in Section 7
                  above.
                </p>
                <p>
                  <span className="font-normal text-gray-900">Data protection officer:</span> until one is
                  appointed, contact the Founder at privacy@rancada.com with any data protection question or request.
                </p>
              </div>
            </div>

            <div className="h-px bg-gray-200 my-16" />

            {/* 12. Changes to Privacy Policy */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-light tracking-tight text-gray-900 mb-6">
                12. Changes to This Privacy Policy
              </h2>
              <div className="space-y-4 text-lg font-light text-gray-600 leading-relaxed">
                <p>
                  Rancada reserves the right to modify this Privacy Policy at any time. Changes will be effective upon posting the updated policy on our website or application. Material changes will be communicated via email or in-app notification at least 30 days before taking effect.
                </p>
                <p>
                  Your continued use of the Services after changes constitutes acceptance of the updated Privacy Policy. We encourage you to review this policy periodically.
                </p>
              </div>
            </div>

            <div className="h-px bg-gray-200 my-16" />

            {/* 13. Contact Information */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-light tracking-tight text-gray-900 mb-6">
                13. Contact Us
              </h2>
              <div className="space-y-4 text-lg font-light text-gray-600 leading-relaxed">
                <p>
                  If you have questions, concerns, or requests regarding this Privacy Policy, your data practices, or to exercise your privacy rights, please contact us at:
                </p>
                <div className="font-normal text-gray-900">
                  <p>Rancada, Inc.</p>
                  {/* TODO (decision L6, T-026): placeholder until PH registration completes. Not a visible page change. */}
                  <p>[Registered address to be confirmed]</p>
                  <p className="mt-4">Email: privacy@rancada.com</p>
                  <p>Support: support@rancada.com</p>
                </div>
                <p className="mt-6">
                  We're committed to responding to all privacy inquiries within 30 days.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default Privacy;
