import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import LandlordHome from "./pages/LandlordHome";
import SignContract from "./pages/SignContract";
import ContractList from "./pages/ContractList";
import LandlordRegister from "./pages/LandlordRegister";
import DashboardLandlord from "./pages/DashboardLandlord";
import MyHouses from "./pages/MyHouses";
import Complaint from "./pages/Complaint";
import PaymentTracking from "./pages/PaymentTracking";
import ProfileLandlord from "./pages/ProfileLandlord";
import AddHouse from "./pages/AddHouse";
import Intro1 from "./pages/Intro1";
import Intro2 from "./pages/Intro2";
import AmenitiesAdd from "./pages/AmenitiesAdd";
import FinalContract from "./pages/FinalContract";
import HouseEdit from "./pages/HouseEdit";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import ReviewHouseDetail from "./pages/ReviewHouseDetail";
import ContactUs from "./pages/ContactUs";
import RentalRequests from "./pages/RentalRequests";
import AddSubAccount from "./pages/AddSubAccount";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools initialIsOpen={false} />
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<LandlordHome />} />
          <Route path="/LandlordRegister" element={<LandlordRegister />} />
          <Route
            path="/DashboardLandlord"
            element={
              <ProtectedRoute renderHeader={true}>
                <DashboardLandlord />
              </ProtectedRoute>
            }
          />
          <Route
            path="/SignContract"
            element={
              <ProtectedRoute renderHeader={true}>
                <SignContract />
              </ProtectedRoute>
            }
          />
          <Route
            path="/AddSubAccount"
            element={
              <ProtectedRoute>
                <AddSubAccount />
              </ProtectedRoute>
            }
          />
          <Route
            path="/RentalRequests"
            element={
              <ProtectedRoute renderHeader={true}>
                <RentalRequests />
              </ProtectedRoute>
            }
          />

          <Route
            path="/FinalContract/:id"
            element={
              <ProtectedRoute renderHeader={true}>
                <FinalContract />
              </ProtectedRoute>
            }
          />
          <Route
            path="/MyHouses"
            element={
              <ProtectedRoute renderHeader={true}>
                <MyHouses />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ContractList"
            element={
              <ProtectedRoute renderHeader={true}>
                <ContractList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ContactUs"
            element={
              <ProtectedRoute renderHeader={true}>
                <ContactUs />
              </ProtectedRoute>
            }
          />
          <Route
            path="/HouseEdit/:id"
            element={
              <ProtectedRoute renderHeader={true}>
                <HouseEdit />
              </ProtectedRoute>
            }
          />
          <Route
            path="/Complaint"
            element={
              <ProtectedRoute renderHeader={true}>
                <Complaint />
              </ProtectedRoute>
            }
          />
          <Route
            path="/PaymentTracking"
            element={
              <ProtectedRoute renderHeader={true}>
                <PaymentTracking />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ProfileLandlord"
            element={
              <ProtectedRoute renderHeader={true}>
                <ProfileLandlord />
              </ProtectedRoute>
            }
          />
          <Route
            path="/AddHouse"
            element={
              <ProtectedRoute renderHeader={true}>
                <AddHouse />
              </ProtectedRoute>
            }
          />
          <Route
            path="/Intro1"
            element={
              <ProtectedRoute renderHeader={true}>
                <Intro1 />
              </ProtectedRoute>
            }
          />
          <Route
            path="/Intro2"
            element={
              <ProtectedRoute renderHeader={true}>
                <Intro2 />
              </ProtectedRoute>
            }
          />
          <Route
            path="/AmenitiesAdd"
            element={
              <ProtectedRoute renderHeader={true}>
                <AmenitiesAdd />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ReviewHouseDetail"
            element={
              <ProtectedRoute renderHeader={true}>
                <ReviewHouseDetail />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
