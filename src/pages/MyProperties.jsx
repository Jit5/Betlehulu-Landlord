const MyProperties = () => {
  const properties = [
    {
      id: 1,
      name: "Sunset Apartments",
      address: "123 Main St, City",
      units: 12,
      occupancy: "92%",
      revenue: "$15,000",
      image: "https://via.placeholder.com/300x200",
    },
    // Add more properties...
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">My Properties</h1>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          <i className="fas fa-plus mr-2"></i>Add Property
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((property) => (
          <div
            key={property.id}
            className="bg-white rounded-lg shadow-md overflow-hidden"
          >
            <img
              src={property.image}
              alt={property.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800">
                {property.name}
              </h3>
              <p className="text-gray-600 text-sm mt-1">{property.address}</p>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Units</p>
                  <p className="font-semibold">{property.units}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Occupancy</p>
                  <p className="font-semibold">{property.occupancy}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Monthly Revenue</p>
                  <p className="font-semibold text-green-600">
                    {property.revenue}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex space-x-2">
                <button className="flex-1 px-3 py-2 bg-blue-50 text-blue-600 rounded-md hover:bg-blue-100">
                  <i className="fas fa-edit mr-2"></i>Edit
                </button>
                <button className="flex-1 px-3 py-2 bg-red-50 text-red-600 rounded-md hover:bg-red-100">
                  <i className="fas fa-trash-alt mr-2"></i>Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyProperties;
