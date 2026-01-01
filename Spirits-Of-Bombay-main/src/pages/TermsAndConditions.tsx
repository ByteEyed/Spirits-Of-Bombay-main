import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const TermsAndConditions = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-4xl font-bold text-foreground mb-8">Terms and Conditions</h1>
        
        <div className="prose prose-invert max-w-none space-y-6">
          <section>
            <h2 className="text-2xl font-semibold text-accent-foreground mb-4">1. Introduction</h2>
            <p className="text-muted-foreground leading-relaxed">
              Welcome to Spirits of Bombay. These Terms and Conditions govern your use of our platform, which connects customers with licensed liquor vendors. By using our services, you agree to abide by these terms in full.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-foreground mb-4">2. Nature of Services</h2>
            <p className="text-muted-foreground leading-relaxed">
              Spirits of Bombay does not sell or distribute liquor directly. We provide a marketplace platform that allows licensed vendors to list their products and fulfill orders placed by eligible customers.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-foreground mb-4">3. Age Restrictions</h2>
            <ul className="text-muted-foreground leading-relaxed space-y-2">
              <li>• Customers must be at least 21 years old to place an order.</li>
              <li>• Age verification is mandatory via Aadhaar Card. PAN, Passport, or Driving License are optional but encouraged.</li>
              <li>• Any fraudulent attempt to falsify age may result in account suspension and legal consequences.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-foreground mb-4">4. Vendor Eligibility and Responsibility</h2>
            <ul className="text-muted-foreground leading-relaxed space-y-2">
              <li>• Vendors must provide a valid government-issued liquor license to register on our platform.</li>
              <li>• Vendors are solely responsible for their product listings, pricing, stock availability, order fulfillment, and delivery services.</li>
              <li>• Vendors must comply with all applicable local and national regulations.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-foreground mb-4">5. Delivery and Fulfillment</h2>
            <ul className="text-muted-foreground leading-relaxed space-y-2">
              <li>• All delivery and product management is handled by the vendor.</li>
              <li>• Spirits of Bombay is not responsible for delivery delays, damaged goods, or any logistics issues.</li>
              <li>• Customers may report complaints about vendors to our support team via email.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-foreground mb-4">6. Post-Purchase Conduct</h2>
            <ul className="text-muted-foreground leading-relaxed space-y-2">
              <li>• Spirits of Bombay is not responsible for any actions taken by customers after consumption of alcohol purchased through the platform.</li>
              <li>• We strongly advise responsible drinking and adherence to local laws regarding public behavior.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-foreground mb-4">7. Payment and Pricing</h2>
            <ul className="text-muted-foreground leading-relaxed space-y-2">
              <li>• Prices are set by vendors and may vary by product and location.</li>
              <li>• All payments are securely processed via third-party gateways.</li>
              <li>• Spirits of Bombay does not store credit card or payment information.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-foreground mb-4">8. Refund and Cancellation Policy</h2>
            <ul className="text-muted-foreground leading-relaxed space-y-2">
              <li>• Refunds and cancellations are subject to the individual vendor's policies.</li>
              <li>• Spirits of Bombay may facilitate dispute resolution but does not guarantee any refund or replacement.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-foreground mb-4">9. Intellectual Property</h2>
            <ul className="text-muted-foreground leading-relaxed space-y-2">
              <li>• All content on the Spirits of Bombay website, including logos, branding, and UI elements, are the property of Spirits of Bombay.</li>
              <li>• Vendor product images and descriptions remain their intellectual property but may be used on our platform for marketing purposes.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-foreground mb-4">10. Privacy and Data Use</h2>
            <ul className="text-muted-foreground leading-relaxed space-y-2">
              <li>• Customer and vendor information is securely handled.</li>
              <li>• We only collect information necessary for verification, order processing, and platform functionality.</li>
              <li>• See our Privacy Policy for more details.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-foreground mb-4">11. Account Termination</h2>
            <p className="text-muted-foreground leading-relaxed">
              Spirits of Bombay reserves the right to terminate user or vendor accounts for violation of terms, fraud, abuse, or misconduct.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-foreground mb-4">12. Updates to Terms</h2>
            <p className="text-muted-foreground leading-relaxed">
              Terms and Conditions may be updated periodically. Continued use of the platform constitutes agreement with the latest version.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-foreground mb-4">13. Governing Law</h2>
            <ul className="text-muted-foreground leading-relaxed space-y-2">
              <li>• These terms are governed by the laws of India.</li>
              <li>• Any legal disputes will fall under the jurisdiction of the courts in Mumbai, Maharashtra.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-foreground mb-4">14. Contact Us</h2>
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

export default TermsAndConditions;