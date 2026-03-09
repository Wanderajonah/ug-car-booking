export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Terms & Conditions</h1>
      <p className="text-gray-600 mb-12">Please read these terms carefully before using our services.</p>

      <div className="prose prose-lg max-w-none space-y-8">
        <section>
          <h2>1. General</h2>
          <p>This website is operated by Uganda Car Rental. By accessing or using this website you agree to these Terms & Conditions. If you do not accept these terms, you are not permitted to use this website.</p>
        </section>

        <section>
          <h2>2. Information on this website</h2>
          <p>Uganda Car Rental makes every effort to ensure that the information on this website is accurate and current. However, we give no warranty as to the quality or freedom from error of the contents. Access and use of this site is at your own risk.</p>
        </section>

        <section>
          <h2>3. Bookings and payments</h2>
          <p>We accept the following payment methods: MTN Mobile Money, Airtel Money, Visa, Mastercard, and cash on pickup. All prices are displayed in Ugandan Shillings (UGX). A booking is confirmed once payment is received.</p>
        </section>

        <section>
          <h2>4. Cancellations</h2>
          <p>Cancellations made at least 72 hours before pickup will receive a full refund. Cancellations made less than 72 hours before may incur a fee. Please contact us for specific cancellation terms.</p>
        </section>

        <section>
          <h2>5. Driver requirements</h2>
          <p>Drivers must be at least 23 years of age and hold a valid driving licence. International licence holders should have a valid permit. Proof of identity and address may be required at pickup.</p>
        </section>

        <section>
          <h2>6. Contact</h2>
          <p>For any questions regarding these terms, please contact us at <a href="mailto:info@ugandacarrental.com" className="text-primary-600 hover:underline">info@ugandacarrental.com</a> or call +256 700 123 456.</p>
        </section>
      </div>
    </div>
  );
}
