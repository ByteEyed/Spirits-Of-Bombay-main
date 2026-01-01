import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-4xl font-bold text-foreground mb-8">Privacy Policy</h1>
        
        <div className="prose prose-invert max-w-none space-y-6">
          <section>
            <h2 className="text-2xl font-semibold text-accent-foreground mb-4">1. Introduction</h2>
            <p className="text-muted-foreground leading-relaxed">
              This Privacy Policy describes how Spirits of Bombay collects, uses, and protects the information of customers and vendors using our platform. By accessing our website, you consent to the practices described here.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-foreground mb-4">2. Data We Collect</h2>
            <p className="text-muted-foreground leading-relaxed mb-3">We collect the following categories of data:</p>
            <ul className="text-muted-foreground leading-relaxed space-y-2">
              <li>• <strong>Personal Identification:</strong> Aadhaar (mandatory), PAN, Passport, or Driving License (optional)</li>
              <li>• <strong>Contact Information:</strong> Name, phone number, email, and delivery address</li>
              <li>• <strong>Vendor Information:</strong> Legal business name, address, license document</li>
              <li>• <strong>Technical Information:</strong> IP address, device/browser data, and usage behavior</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-foreground mb-4">3. Purpose of Data Collection</h2>
            <p className="text-muted-foreground leading-relaxed mb-3">We collect this information for the following reasons:</p>
            <ul className="text-muted-foreground leading-relaxed space-y-2">
              <li>• Age verification and legal eligibility</li>
              <li>• Order processing and communication</li>
              <li>• Vendor authentication</li>
              <li>• Location-based services (like showing nearby shops)</li>
              <li>• Marketing (only if consented to)</li>
              <li>• Fraud prevention and security</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-foreground mb-4">4. Data Sharing</h2>
            <p className="text-muted-foreground leading-relaxed mb-3">Spirits of Bombay does not sell or rent your data. We may share data with:</p>
            <ul className="text-muted-foreground leading-relaxed space-y-2">
              <li>• Vendors (for fulfilling customer orders)</li>
              <li>• Payment gateways and shipping partners</li>
              <li>• Law enforcement or government bodies when legally required</li>
              <li>• Internal teams for support, development, and fraud prevention</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-foreground mb-4">5. Data Protection</h2>
            <p className="text-muted-foreground leading-relaxed mb-3">We implement strong technical and organizational measures to protect user data, including:</p>
            <ul className="text-muted-foreground leading-relaxed space-y-2">
              <li>• Secure encrypted connections (SSL)</li>
              <li>• Role-based access control for sensitive information</li>
              <li>• Compliance with Indian data protection regulations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-foreground mb-4">6. Your Rights</h2>
            <p className="text-muted-foreground leading-relaxed mb-3">Users have the right to:</p>
            <ul className="text-muted-foreground leading-relaxed space-y-2">
              <li>• Access their data</li>
              <li>• Request correction or deletion</li>
              <li>• Withdraw consent for non-essential processing</li>
              <li>• Request a copy of their data in a portable format</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-3">
              To exercise your rights, contact us at: <strong>support@spiritsofbombay.in</strong>
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-foreground mb-4">7. Cookies and Analytics</h2>
            <p className="text-muted-foreground leading-relaxed">
              We use cookies to enhance user experience, enable core functionality (like login sessions), and for analytics purposes. Users can manage cookie preferences through browser settings.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-foreground mb-4">8. Data Retention</h2>
            <p className="text-muted-foreground leading-relaxed mb-3">We retain your data:</p>
            <ul className="text-muted-foreground leading-relaxed space-y-2">
              <li>• As long as your account is active</li>
              <li>• As long as required by law for tax and regulatory compliance</li>
              <li>• Until you request deletion, if legally permissible</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-foreground mb-4">9. Changes to This Policy</h2>
            <p className="text-muted-foreground leading-relaxed">
              We may update this Privacy Policy. All changes will be posted on our website, and significant updates may be communicated via email.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-foreground mb-4">10. Contact Information</h2>
            <p className="text-muted-foreground leading-relaxed mb-3">For questions or concerns regarding privacy, reach us at:</p>
            <ul className="text-muted-foreground leading-relaxed space-y-2">
              <li>• Email: support@spiritsofbombay.in</li>
              <li>• Location: Mumbai, Maharashtra, India</li>
            </ul>
          </section>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;