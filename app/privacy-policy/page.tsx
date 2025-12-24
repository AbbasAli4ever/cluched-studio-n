import React from 'react';
const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-black text-white py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <header className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Hitmarker Normal', sans-serif" }}>
            Privacy Policy
          </h1>
          <p className="text-xl text-[#C1F611] font-semibold mb-3" style={{ fontFamily: "'Manrope', sans-serif" }}>
            Multihop by Clutched Studio
          </p>
          <p className="text-sm text-gray-400 mb-2" style={{ fontFamily: "'Manrope', sans-serif" }}>
            A SwiftNine brand
          </p>
          <div className="flex flex-col sm:flex-row sm:gap-6 text-sm text-gray-400" style={{ fontFamily: "'Manrope', sans-serif" }}>
            <p><strong className="text-gray-300">Effective date:</strong> December 18, 2025</p>
            <p><strong className="text-gray-300">Last updated:</strong> December 18, 2025</p>
          </div>
        </header>
        {/* Intro */}
        <section className="mb-12 text-gray-300 leading-relaxed" style={{ fontFamily: "'Manrope', sans-serif" }}>
          <p className="mb-4 text-base">
            SwiftNine ("SwiftNine", "we", "us") is the parent company of <strong className="text-white">Clutched Studio</strong>. This Privacy Policy explains how information is handled when you use:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-gray-400">
            <li>the SwiftNine website (the "Website"), and</li>
            <li>our mobile game <strong className="text-white">Multihop</strong> (the "Game"), available on <strong className="text-white">Google Play (Android)</strong> and the <strong className="text-white">Apple App Store (iOS)</strong>.</li>
          </ul>
          <div className="bg-[#C1F611]/10 border border-[#C1F611]/30 p-5 rounded-lg">
            <p className="text-[#C1F611] text-sm">
              Multihop is an endless runner that includes Ads (interstitial and rewarded) and In-app purchases.
            </p>
          </div>
        </section>
        {/* Sections */}
        <div className="space-y-10">
          {/* 1) Contact details */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Hitmarker Normal', sans-serif" }}>1. Contact Details</h2>
            <div className="text-gray-300 bg-[#111] p-6 rounded-lg border border-gray-800 space-y-2" style={{ fontFamily: "'Manrope', sans-serif" }}>
              <p><strong className="text-gray-200">Company:</strong> SwiftNine (parent company of Clutched Studio)</p>
              <p><strong className="text-gray-200">Email:</strong> <a href="mailto:info@swiftnine.com" className="text-[#C1F611] hover:text-[#A8D610] transition-colors">info@swiftnine.com</a></p>
              <p><strong className="text-gray-200">Address:</strong> 16192 Coastal Highway, Lewes, Delaware 19958, USA</p>
            </div>
          </section>
          {/* 2) What we collect */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Hitmarker Normal', sans-serif" }}>2. What We Collect</h2>
            <div className="space-y-5" style={{ fontFamily: "'Manrope', sans-serif" }}>
              <div className="bg-[#111] p-5 rounded-lg border border-gray-800">
                <h3 className="font-semibold text-[#C1F611] mb-2">A) Information you provide</h3>
                <p className="text-gray-300">Support communications: Your email address and content of messages sent to us.</p>
              </div>
              <div className="bg-[#111] p-5 rounded-lg border border-gray-800">
                <h3 className="font-semibold text-[#C1F611] mb-2">B) Information collected automatically (Game)</h3>
                <p className="mb-3 text-gray-300">
                  We use third-party services for ads and purchases. These may process:
                </p>
                <ul className="list-disc pl-6 grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-400">
                  <li>Device & OS info</li>
                  <li>App version & Language</li>
                  <li>IP address (approx. location)</li>
                  <li>Ad-related events</li>
                  <li>Purchase validation data</li>
                </ul>
              </div>
              <div className="bg-[#111] p-5 rounded-lg border border-gray-800">
                <h3 className="font-semibold text-[#C1F611] mb-2">C) Information collected automatically (Website)</h3>
                <p className="text-gray-300">
                  Standard logs such as IP address, browser user agent, and page visit times.
                </p>
              </div>
            </div>
          </section>
          {/* 3) Third-party services */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Hitmarker Normal', sans-serif" }}>3. Third-Party Services</h2>
            <div className="grid md:grid-cols-2 gap-4" style={{ fontFamily: "'Manrope', sans-serif" }}>
              <div className="p-5 rounded-lg border border-gray-800 bg-[#111]">
                <h3 className="font-bold mb-2 text-[#C1F611]">Advertising</h3>
                <p className="text-sm text-gray-300">Google AdMob (Interstitial & Rewarded Ads)</p>
              </div>
              <div className="p-5 rounded-lg border border-gray-800 bg-[#111]">
                <h3 className="font-bold mb-2 text-[#C1F611]">In-app purchases</h3>
                <p className="text-sm text-gray-300">Google Play Billing & Apple StoreKit 2</p>
              </div>
            </div>
          </section>
          {/* 4) Kids and family */}
          <section className="bg-gradient-to-br from-[#C1F611]/10 to-[#C1F611]/5 p-6 rounded-lg border border-[#C1F611]/30">
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Hitmarker Normal', sans-serif" }}>4. Kids and Family Audiences</h2>
            <p className="text-sm mb-4 text-gray-300" style={{ fontFamily: "'Manrope', sans-serif" }}>
              Multihop is intended for <strong className="text-white">all ages</strong> (3+ age rating). Apps targeting children or "family" categories have specific requirements from Google Play and the Apple App Store that govern how data and SDKs are used.
            </p>
            <h3 className="font-semibold text-[#C1F611] mb-2" style={{ fontFamily: "'Manrope', sans-serif" }}>Ads and kids</h3>
            <p className="text-sm text-gray-300" style={{ fontFamily: "'Manrope', sans-serif" }}>
              We intend to avoid personalized advertising for child audiences and request child-directed treatment where required.
            </p>
          </section>
          {/* 5) How we use information */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Hitmarker Normal', sans-serif" }}>5. How We Use Information</h2>
            <ul className="list-disc pl-6 text-sm space-y-2 text-gray-300" style={{ fontFamily: "'Manrope', sans-serif" }}>
              <li>Operate and maintain Game features</li>
              <li>Show ads and basic measurement</li>
              <li>Validate & restore in-app purchases</li>
              <li>Provide support & resolve issues</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>
          {/* 6) Sharing of information */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Hitmarker Normal', sans-serif" }}>6. Sharing of Information</h2>
            <ul className="list-disc pl-6 text-sm space-y-2 text-gray-300 mb-3" style={{ fontFamily: "'Manrope', sans-serif" }}>
              <li>Service providers helping with ads/support</li>
              <li>Google & Apple for ad serving and purchase processing</li>
              <li>Law enforcement or legal requests if required</li>
            </ul>
            <p className="text-xs text-gray-400" style={{ fontFamily: "'Manrope', sans-serif" }}>
              We do not sell personal information in the "data broker" sense.
            </p>
          </section>
          {/* 7) App Tracking Transparency */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Hitmarker Normal', sans-serif" }}>7. App Tracking Transparency (iOS)</h2>
            <p className="text-sm text-gray-300" style={{ fontFamily: "'Manrope', sans-serif" }}>
              If tracking as defined by Apple is implemented, we will request permission via the system prompt and respect your choice.
            </p>
          </section>
          {/* 8) Your choices */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Hitmarker Normal', sans-serif" }}>8. Your Choices</h2>
            <ul className="list-disc pl-6 text-sm space-y-2 text-gray-300" style={{ fontFamily: "'Manrope', sans-serif" }}>
              <li>Platform controls (Android/iOS) to limit advertising identifiers</li>
              <li>"Remove Ads" purchases stop ads where applicable</li>
            </ul>
          </section>
          {/* 9) Data retention */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Hitmarker Normal', sans-serif" }}>9. Data Retention</h2>
            <p className="text-sm text-gray-300" style={{ fontFamily: "'Manrope', sans-serif" }}>
              We retain data only as needed for support and legal compliance.
            </p>
          </section>
          {/* 10) Security */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Hitmarker Normal', sans-serif" }}>10. Security</h2>
            <p className="text-sm text-gray-300" style={{ fontFamily: "'Manrope', sans-serif" }}>
              Reasonable technical measures are used to protect information, but no system is 100% secure.
            </p>
          </section>
          {/* 11) Children's privacy */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Hitmarker Normal', sans-serif" }}>11. Children's Privacy</h2>
            <p className="text-sm text-gray-300" style={{ fontFamily: "'Manrope', sans-serif" }}>
              We do not knowingly collect personal information from children in a way that would require parental consent. If you believe a child has provided us personal information, contact us at <a href="mailto:info@swiftnine.com" className="text-[#C1F611] hover:text-[#A8D610] transition-colors">info@swiftnine.com</a> and we will take reasonable steps to delete it.
            </p>
          </section>
          {/* 12) Your privacy rights */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Hitmarker Normal', sans-serif" }}>12. Your Privacy Rights</h2>
            <p className="text-sm text-gray-300" style={{ fontFamily: "'Manrope', sans-serif" }}>
              Depending on where you live, you may have rights such as access, correction, deletion, and portability. Contact us at <a href="mailto:info@swiftnine.com" className="text-[#C1F611] hover:text-[#A8D610] transition-colors">info@swiftnine.com</a> to exercise these rights.
            </p>
          </section>
          {/* 13) International transfers */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Hitmarker Normal', sans-serif" }}>13. International Data Transfers</h2>
            <p className="text-sm text-gray-300" style={{ fontFamily: "'Manrope', sans-serif" }}>
              Data may be processed outside your country. Appropriate safeguards are used where required.
            </p>
          </section>
          {/* 14) Changes to this policy */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Hitmarker Normal', sans-serif" }}>14. Changes to This Policy</h2>
            <p className="text-sm text-gray-300" style={{ fontFamily: "'Manrope', sans-serif" }}>
              We may update this Privacy Policy from time to time. We will update the "Last updated" date above and provide notice where required.
            </p>
          </section>
          {/* 15) Third-party policies (for transparency) */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Hitmarker Normal', sans-serif" }}>15. Third-Party Policies</h2>
            <p className="text-sm mb-4 text-gray-300" style={{ fontFamily: "'Manrope', sans-serif" }}>Below are links to related official platform privacy pages:</p>
            <ul className="list-disc pl-6 text-sm space-y-2 text-gray-300" style={{ fontFamily: "'Manrope', sans-serif" }}>
              <li><a href="https://policies.google.com/privacy" className="text-[#C1F611] hover:text-[#A8D610] transition-colors">Google Privacy Policy</a></li>
              <li><a href="https://support.google.com/admob/answer/6219315" className="text-[#C1F611] hover:text-[#A8D610] transition-colors">Google AdMob Child-Directed Treatment Info</a></li>
              <li><a href="https://support.google.com/googleplay/android-developer/answer/9893335" className="text-[#C1F611] hover:text-[#A8D610] transition-colors">Google Play Data Safety & Privacy</a></li>
              <li><a href="https://support.google.com/googleplay/android-developer/answer/12918983" className="text-[#C1F611] hover:text-[#A8D610] transition-colors">Google Play Families Policy</a></li>
              <li><a href="https://support.google.com/googleplay/android-developer/answer/9859455" className="text-[#C1F611] hover:text-[#A8D610] transition-colors">Google Play Developer Privacy Requirements</a></li>
              <li><a href="https://developer.apple.com/app-store/app-privacy-details/" className="text-[#C1F611] hover:text-[#A8D610] transition-colors">Apple App Privacy Details</a></li>
              <li><a href="https://developer.apple.com/documentation/apptrackingtransparency" className="text-[#C1F611] hover:text-[#A8D610] transition-colors">Apple App Tracking Transparency</a></li>
              <li><a href="https://support.apple.com/en-us/102420" className="text-[#C1F611] hover:text-[#A8D610] transition-colors">Apple Children's Privacy Info</a></li>
            </ul>
          </section>
        </div>
      
      </div>
    </div>
  );
};
export default PrivacyPolicy;