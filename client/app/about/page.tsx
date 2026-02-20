
export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">About WelfareXplain</h1>
      
      <div className="prose lg:prose-xl text-gray-600 space-y-6">
        <p>
          WelfareXplain is a digital welfare assistance platform designed to bridge the gap between government schemes and citizens in India. 
          Our mission is to empower elderly citizens, farmers, and workers by providing a transparent, accessible, and easy-to-use interface 
          to discover and understand their rights.
        </p>

        <h2 className="text-2xl font-semibold text-gray-800">Why Explainable AI?</h2>
        <p>
          Traditional systems often give a simple "Eligible" or "Not Eligible" response without explaining why. 
          WelfareXplain uses Explainable AI (XAI) to break down the decision-making process. 
          We show you exactly which criteria you met and which you missed, building trust and helping you correct any mistakes.
        </p>

        <h2 className="text-2xl font-semibold text-gray-800">Key Features</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Smart Eligibility Engine:</strong> Instantly check eligibility for multiple schemes.</li>
          <li><strong>Transparent Reasoning:</strong> See the logic behind every decision.</li>
          <li><strong>Link Verification:</strong> Protect yourself from scams by verifying official URLs.</li>
          <li><strong>AI Chatbot:</strong> Get answers to your questions in simple language.</li>
        </ul>

        <h2 className="text-2xl font-semibold text-gray-800">Privacy & Trust</h2>
        <p>
          We prioritize your privacy. No personal data is shared with third parties. 
          We are committed to building a safe and inclusive digital ecosystem for all.
        </p>
      </div>
    </div>
  );
}
