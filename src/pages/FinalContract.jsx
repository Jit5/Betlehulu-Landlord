import Header from "../components/Header";

const SAMPLE_CONTRACT = {
  id: "CONTRACT123",
  propertyDetails: {
    id: "PROP123",
    title: "Luxury 2BR Apartment",
    address: "123 Main St, Addis Ababa",
    specificRules: [
      "No pets allowed",
      "Quiet hours from 10 PM to 6 AM",
      "No smoking inside the property",
    ],
  },
  landlord: {
    name: "John Doe",
    signature: "data:image/png;base64,...", // Sample signature data URL
  },
  renter: {
    name: "Jane Smith",
    signature: "data:image/png;base64,...", // Sample signature data URL
  },
  startDate: "2024-01-15",
  governmentRules: [
    "Rent must be paid within the first 5 days of each month",
    "The security deposit must be equal to one month's rent",
    "Property maintenance is the landlord's responsibility",
    "Tenants must give 30 days notice before moving out",
    "No major alterations without landlord's written permission",
  ],
};

const FinalContract = () => {
  // In a real application, you would fetch the contract data using the contractId
  const contract = SAMPLE_CONTRACT;

  return (
    <div>
      <Header />
      <div className="max-w-4xl mx-auto p-6 mt-14">
        <div className="bg-white shadow-lg rounded-lg p-8">
          <div className="space-y-6 contract-document">
            {/* Contract Header */}
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold mb-2">RENTAL AGREEMENT</h1>
              <div className="text-sm text-gray-600">
                Contract #: {contract.id}
                <br />
                Date: {new Date(contract.startDate).toLocaleDateString()}
              </div>
            </div>

            {/* Property Details */}
            <div className="border-b pb-6">
              <h2 className="font-bold text-lg mb-4">PROPERTY DETAILS</h2>
              <p>
                <strong>Property ID:</strong> {contract.propertyDetails.id}
                <br />
                <strong>Title:</strong> {contract.propertyDetails.title}
                <br />
                <strong>Address:</strong> {contract.propertyDetails.address}
              </p>
            </div>

            {/* Parties */}
            <div className="border-b pb-6">
              <h2 className="font-bold text-lg mb-4">PARTIES</h2>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-2">Landlord</h3>
                  <p>
                    <strong>Name:</strong> {contract.landlord.name}
                    <br />
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Renter</h3>
                  <p>
                    <strong>Name:</strong> {contract.renter.name}
                  </p>
                </div>
              </div>
            </div>

            {/* Rules */}
            <div className="border-b pb-6">
              <h2 className="font-bold text-lg mb-4">TERMS AND CONDITIONS</h2>

              <h3 className="font-semibold mb-2">Government Regulations</h3>
              <ul className="list-disc pl-5 mb-4">
                {contract.governmentRules.map((rule, index) => (
                  <li key={index} className="mb-1">
                    {rule}
                  </li>
                ))}
              </ul>

              <div>
                <h2 className="font-bold text-lg mt-8 mb-4">
                  2. ACKNOWLEDGMENT AND AGREEMENT
                </h2>
                <p className="text-justify">
                  The parties mentioned above acknowledge that they have read
                  and understood all terms and conditions outlined in this
                  Agreement. They agreed to comply with all government rules and
                  regulations regarding property rental, including those not
                  explicitly stated in this contract. Furthermore, They agreed
                  to abide by Betlehulu&apos;s privacy policy and terms of
                  service.
                </p>
              </div>
            </div>

            {/* Signatures */}
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div>
                <h3 className="font-semibold mb-2">
                  Landlord&apos;s Signature
                </h3>
                <div className="border rounded-lg p-2">
                  <img
                    src={contract.landlord.signature}
                    alt="Landlord's signature"
                    className="w-full h-32 object-contain"
                  />
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  {contract.landlord.name}
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Renter&apos;s Signature</h3>
                <div className="border rounded-lg p-2">
                  <img
                    src={contract.renter.signature}
                    alt="Renter's signature"
                    className="w-full h-32 object-contain"
                  />
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  {contract.renter.name}
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-8 pt-8 border-t text-center text-sm text-gray-500">
              <p>Betlehulu Property Rental Services</p>
              <p>This is a legally binding document.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinalContract;
