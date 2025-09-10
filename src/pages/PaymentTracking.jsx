import { useState, useEffect } from "react";
import { AiOutlineDown, AiOutlineSearch } from "react-icons/ai";
import { BsCashCoin } from "react-icons/bs";
import Table from "../components/Table";
import Header from "../components/Header";
import axios from "axios";

const API_BASE_URL = "http://localhost:8000/api"; // Assuming this is your base URL

const PaymentTracking = () => {
  const [payments, setPayments] = useState([]);
  const [filterCriteria, setFilterCriteria] = useState("renter");
  const [filterValue, setFilterValue] = useState("");
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [summary, setSummary] = useState({ totalPaid: 0, overdueAmount: 0 });

  useEffect(() => {
    const fetchPayments = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(
          `${API_BASE_URL}/payment/total-landlord-summary`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        console.log(response.data.data);
        if (response.data.data && response.data.data.payments) {
          setPayments(response.data.data.payments);
        } else {
          setPayments([]);
        }

        setSummary({
          totalPaid: response.data.data.totalPaid || 0,
          overdueAmount: response.data.data.overdueAmount || 0,
        });
      } catch (error) {
        setError("Failed to fetch payment data.");
        console.error("Error fetching payments:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, []);

  const handleCriteriaChange = (criteria) => {
    setFilterCriteria(criteria);
    setDropdownOpen(false);
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "paid":
        return "bg-green-100 text-green-800";
      case "overdue":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const filteredPayments = payments.filter((payment) => {
    const searchValue = filterValue.toLowerCase();
    switch (filterCriteria) {
      case "renter":
        return payment.renter.toLowerCase().includes(searchValue);
      case "status":
        return payment.status.toLowerCase().includes(searchValue);
      case "date":
        return payment.paymentDate && payment.paymentDate.includes(searchValue);
      default:
        return true;
    }
  });

  if (loading) {
    return <div>Loading payments...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <Header />
      <div className="bg-gray-50 min-h-screen p-8 mt-14">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-xl shadow-xl p-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800">
                Payment Tracking Dashboard
              </h2>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

              <div className="bg-gray-100 p-6 rounded-xl shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-600 text-sm font-semibold">
                      Paid Amount
                    </p>
                    <p className="text-2xl font-bold text-green-800">
                      {summary.totalPaid} ETB
                    </p>
                  </div>
                  <BsCashCoin className="text-green-500 text-3xl" />
                </div>
              </div>
              <div className="bg-gray-100 p-6 rounded-xl shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-red-600 text-sm font-semibold">
                      Overdue Amount
                    </p>
                    <p className="text-2xl font-bold text-red-800">
                      {summary.overdueAmount} ETB
                    </p>
                  </div>
                  <BsCashCoin className="text-red-500 text-3xl" />
                </div>
              </div>
            </div>

            {/* Filter Section */}
            <div className="mb-6 flex flex-wrap items-center gap-4">
              <div className="relative">
                <div
                  onClick={() => setDropdownOpen(!isDropdownOpen)}
                  className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg cursor-pointer hover:border-[#4f9857] transition-all duration-200"
                >
                  <span className="text-gray-700">Filter by</span>
                  <AiOutlineDown className="text-gray-500" />
                </div>
                {isDropdownOpen && (
                  <div className="absolute z-10 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100">
                    {["Renter Name", "Payment Status", "Payment Date"].map(
                      (option) => (
                        <div
                          key={option}
                          onClick={() =>
                            handleCriteriaChange(
                              option.toLowerCase().split(" ")[0]
                            )
                          }
                          className="px-4 py-2 hover:bg-[#4f9857] hover:text-white cursor-pointer transition-colors"
                        >
                          {option}
                        </div>
                      )
                    )}
                  </div>
                )}
              </div>

              <div className="flex-1 relative">
                <AiOutlineSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder={
                    filterCriteria === "date"
                      ? "Search by date (YYYY-MM-DD)"
                      : `Search by ${filterCriteria}...`
                  }
                  value={filterValue}
                  onChange={(e) => setFilterValue(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4f9857] transition-all duration-200"
                />
              </div>
            </div>

            {/* Enhanced Table */}
            <div className="overflow-x-auto">
              {payments.length === 0 ? (
                <p className="text-center py-4">
                  No payment history available.
                </p>
              ) : (
                <Table
                  headers={[
                    "Renter",
                    "Amount",
                    "Due Date",
                    "Payment Date",
                    "Status",
                  ]}
                  data={filteredPayments}
                  renderRow={(payment) => (
                    <>
                      <td className="p-4 border-b">{payment.renter}</td>
                      <td className="p-4 border-b font-medium">
                        {payment.amount} ETB
                      </td>
                      <td className="p-4 border-b">{payment.dueDate}</td>
                      <td className="p-4 border-b">{payment.paymentDate}</td>
                      <td className="p-4 border-b">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                            payment.status
                          )}`}
                        >
                          {payment.status}
                        </span>
                      </td>
                    </>
                  )}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentTracking;