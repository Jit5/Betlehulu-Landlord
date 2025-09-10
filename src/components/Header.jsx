import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "../styles/style.css";
import axios from "axios";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { FaSignOutAlt } from "react-icons/fa";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const location = useLocation();
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const profileDropdownRef = useRef(null);
  const queryClient = useQueryClient();

  const API_BASE_URL = "http://localhost:8000/api/betlehulu";
  const NOTIFICATION_API_URL = `${API_BASE_URL}/notfication/getNotif`;

  const { data: userData, isLoading: isUserLoading } = useQuery({
    queryKey: ["user"],
    queryFn: async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/User/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        return response.data.user;
      } catch (error) {
        console.error("Error fetching user data:", error);
        throw error;
      }
    },
  });

  const {
    data: notificationsData,
    isLoading: isNotificationsLoading,
    refetch: refetchNotifications,
  } = useQuery({
    queryKey: ["notifications"],
    queryFn: async () => {
      try {
        const response = await axios.get(NOTIFICATION_API_URL, {
          headers: { Authorization: `Bearer ${token}` },
        });
        return response.data?.data?.notificaiton || [];
      } catch (error) {
        console.error("Error fetching notifications:", error);
        return [];
      }
    },
  });

  const markAsReadMutation = useMutation(
    (notificationId) =>
      axios.patch(
        // Changed to PATCH
        `${API_BASE_URL}/notfication/markAsRead/${notificationId}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      ),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(["notifications"]); // Invalidate the notification query on successful update
      },
      onError: (error) => {
        console.error("Error marking notification as read:", error);
      },
    }
  );

  useEffect(() => {
    if (token) {
      refetchNotifications();
    }
  }, [token, refetchNotifications]);

  const notifications = notificationsData;

  const handleMarkAsRead = async (notificationId) => {
    await markAsReadMutation.mutateAsync(notificationId);
  };

  const menuItems = [
    { label: "Dashboard", path: "/DashboardLandlord" },
    { label: "My Houses", path: "/MyHouses" },
    { label: "Complaint", path: "/Complaint" },
    { label: "Payments", path: "/PaymentTracking" },
    { label: "Contracts", path: "/ContractList" },
    { label: "Add House", path: "/Intro1" },
    { label: "Requests", path: "/RentalRequests" },
  ];

  const isActiveLink = (path) => location.pathname === path;

  const getInitials = () => {
    if (userData && userData.firstName && userData.lastName) {
      return `${userData.firstName.charAt(0)}${userData.lastName.charAt(
        0
      )}`.toUpperCase();
    } else if (userData && userData.username) {
      return userData.username.charAt(0).toUpperCase();
    }
    return "UN";
  };
  const profileImage = userData?.photo;
  const isDefaultImage = profileImage === "default.jpg";

  const handleProfileClick = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/landlord");
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        profileDropdownRef.current &&
        !profileDropdownRef.current.contains(event.target)
      ) {
        setIsProfileDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [profileDropdownRef]);

  return (
    <header className="bg-white shadow-md fixed w-full top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <Link to="/landlord" className="flex items-center">
              <span className="text-2xl font-bold text-green-700">
                Betlehulu
              </span>
            </Link>
          </div>

          <nav className="hidden md:flex space-x-8">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm px-3 py-1 rounded-l transition-colors ${
                  isActiveLink(item.path)
                    ? "text-green-700 font-semibold"
                    : "text-gray-800 hover:text-green-700"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <button
              className="text-gray-600 hover:text-green-600 relative"
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
              {/* Notification Badge */}
              {notifications?.length > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                  {notifications.length}
                </span>
              )}
            </button>

            {/* Profile Icon */}
            <div className="relative" ref={profileDropdownRef}>
              <button
                onClick={handleProfileClick}
                className="h-8 w-8 rounded-full overflow-hidden focus:outline-none"
              >
                {isUserLoading ? (
                  <div className="h-8 w-8 rounded-full bg-gray-300 animate-pulse"></div>
                ) : (
                  <>
                    {profileImage && !isDefaultImage ? (
                      <img
                        src={profileImage}
                        alt="Profile"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = "https://via.placeholder.com/150";
                        }}
                      />
                    ) : (
                      <div className="h-8 w-8 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                        <span className="text-sm font-medium">
                          {getInitials()}
                        </span>
                      </div>
                    )}
                  </>
                )}
              </button>
              {/* Profile Dropdown */}
              {isProfileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-md z-50">
                  <div className="py-2">
                    <Link
                      to="/ProfileLandlord"
                      className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                    >
                      Profile
                    </Link>
                    <button
                      className="flex items-center text-gray-800 hover:bg-gray-100
                                            w-full px-4 py-2 text-left"
                      onClick={handleLogout}
                    >
                      <FaSignOutAlt className="text-red-400" />
                      <span className="ml-4 text-sm font-medium">Logout</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-green-600 hover:bg-gray-100 focus:outline-none"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isActiveLink(item.path)
                    ? "text-green-700 bg-green-50"
                    : "text-gray-600 hover:text-green-600"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Notifications Dropdown */}
      {isNotificationsOpen && (
        <div className="absolute right-0 mt-2 w-auto bg-white shadow-lg rounded-md z-50">
          <div className="py-2">
            {isNotificationsLoading ? (
              <div className="px-4 py-2 text-gray-600">
                Loading notifications...
              </div>
            ) : notifications?.length === 0 ? (
              <div className="px-4 py-2 text-gray-600">No notifications</div>
            ) : (
              notifications &&
              notifications.map((notification) => (
                <div
                  key={notification._id}
                  className="px-4 py-2 text-gray-800 hover:bg-gray-100 flex justify-between items-center"
                >
                  <span>{notification.message}</span>
                  <button
                    onClick={() => handleMarkAsRead(notification._id)}
                    className="ml-2 text-green-500 hover:text-green-700 focus:outline-none text-sm"
                  >
                    Mark as Read
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
