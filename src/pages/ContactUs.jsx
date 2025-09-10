import { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { PropagateLoader } from "react-spinners";

const ContactUs = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("authToken");

  const isLoggedIn = token !== null;

  useEffect(() => {
    if (isLoggedIn) {
      const fetchUserData = async () => {
        try {
          setLoading(true);
          const response = await fetch(
            "http://localhost:8000/api/betlehulu/User/me",
            {
              method: "GET",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
              },
            }
          );

          if (response.ok) {
            const data = await response.json();
            const { firstName, lastName, email } = data.user;
            setName(`${firstName} ${lastName}`); // Combine first name and last name
            setEmail(email);
            // setLoading(false);
          } else {
            setError("Failed to fetch user data.");
            // setLoading(false);
          }
        } catch (error) {
          setError("Error fetching user data.");
        } finally {
          setLoading(false);
        }
      };

      fetchUserData();
    } else {
      setLoading(false);
    }
  }, [isLoggedIn]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!subject || !message) {
      setError("Subject and message are required.");
      return;
    }

    // Prepare the request body
    const requestBody = {
      email,
      subject,
      message,
    };

    try {
      const response = await fetch(
        "http://localhost:8000/api/betlehulu/User/contactUs",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(requestBody),
        }
      );

      if (response.ok) {
        setSuccess(true);
        setSubject("");
        setMessage("");
        toast.success("Your message has been sent successfully!");
      } else {
        const data = await response.json();
        setError(data.message || "Something went wrong, please try again.");
        toast.error("Something went wrong, please try again.");
      }
    } catch (error) {
      setError("Error connecting to the server. Please try again later.");
      toast.error("Error connecting to the server. Please try again later.");
    }
  };

  return (
    <div>
      <ToastContainer />
      <div
        className="container mx-auto p-10 mt-5 bg-green-10 max-w-3xl rounded-lg shadow-lg relative overflow-hidden"
        style={{ marginTop: "5rem", marginBottom: "5rem" }}
      >
        <div className="absolute top-[-20px] left-[-20px] w-[120px] h-[120px] bg-[radial-gradient(circle_at_30%_30%,_#4f985755_5px,_transparent_6px),_radial-gradient(circle_at_70%_70%,_#4f985755_5px,_transparent_6px),_radial-gradient(circle_at_50%_50%,_#4f985755_8px,_transparent_9px)] rotate-[-45deg] opacity-70"></div>
        <div className="absolute bottom-[-20px] right-[-20px] w-[150px] h-[150px] bg-[linear-gradient(45deg,_transparent_48%,_#4f985755_49%,_#4f985755_51%,_transparent_52%),_linear-gradient(-45deg,_transparent_48%,_#4f985755_49%,_#4f985755_51%,_transparent_52%)] opacity-60"></div>
        <div className="absolute top-[20px] right-[20px] w-[40px] h-[30px] border-2 border-[#4f985755] rounded-md">
          <div className="absolute top-0 left-0 right-0 bottom-0 bg-[linear-gradient(45deg,_transparent_43%,_#4f985755_44%,_#4f985755_56%,_transparent_57%),_linear-gradient(-45deg,_transparent_43%,_#4f985755_44%,_#4f985755_56%,_transparent_57%)]"></div>
        </div>

        <div className="relative z-10 mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center">
            Contact Us
          </h2>
          <p className="text-center text-gray-600 mb-8">
            We want to hear from our customers! Feel free to reach out with any
            questions, feedback, or suggestions.
          </p>

          {/* Display loading spinner */}
          <div className="flex flex-col items-center justify-center space-y-4 pb-8">
            <PropagateLoader color="#4f9758" loading={loading} size={20} />
            {/* <p className="text-green-600 font-semibold text-lg tracking-wide">
            Loading You Data...
          </p> */}
          </div>
          {/* Display error or success message */}
          {/* {error && <p className="text-red-600 text-center">{error}</p>} */}
          {/* {success && <p className="text-green-600 text-center">Your message has been sent successfully!</p>} */}

          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your Name"
              className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4f9857]"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              readOnly={isLoggedIn}
            />
            <input
              type="email"
              placeholder="Your Email"
              className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4f9857]"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              readOnly={isLoggedIn}
            />
            <input
              type="text"
              placeholder="Subject"
              className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4f9857]"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            />
            <textarea
              placeholder="Your Message"
              className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4f9857] h-36"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
            <button
              type="submit"
              className="bg-[#4f9857] text-white py-3 rounded-md hover:bg-green-700 transition-colors font-semibold"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
