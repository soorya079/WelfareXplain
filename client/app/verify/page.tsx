
import LinkVerifier from "@/components/LinkVerifier";

export default function VerifyPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Scheme Link Verification</h1>
      <LinkVerifier />
      
      <div className="mt-12 max-w-2xl text-center">
        <h2 className="text-xl font-semibold mb-4">Why Verify?</h2>
        <p className="text-gray-600">
          Scammers often create fake websites that look like government portals to steal money or personal data. 
          Always check the URL before entering your details. Authentic government sites usually end in 
          <span className="font-mono bg-gray-100 p-1 rounded mx-1 text-blue-700">.gov.in</span> or 
          <span className="font-mono bg-gray-100 p-1 rounded mx-1 text-blue-700">.nic.in</span>.
        </p>
      </div>
    </div>
  );
}
