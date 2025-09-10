import Header from "../components/Header";

function FinalAdd() {
  return (
    <div>
      <Header />
      <div className="container mx-auto p-8 bg-white rounded-lg shadow-xl max-w-lg mt-32">
        <h1 className="text-3xl font-extrabold text-center text-green-700 mb-6">
          Congratulations!
        </h1>
        <p className="text-lg text-gray-700 mb-4 text-center">
          You have successfully completed the process! Feel free to review your
          details or make any necessary changes.
        </p>
        <p className="text-md text-gray-600 mb-8 text-center">
          If your house is verified, it will be posted within 3 days.
        </p>
        <div className="flex justify-center mt-8">
          <button
            className="bg-green-700 text-white px-6 py-3 rounded-lg shadow-md transform hover:scale-105 transition-transform duration-300 focus:outline-none focus:ring-4 focus:ring-green-300"
            onClick={() => alert("Review details or navigate elsewhere")}
          >
            Review Details
          </button>
        </div>
      </div>
    </div>
  );
}

export default FinalAdd;
