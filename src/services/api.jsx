// src/services/api.js
import axios from "axios";

const API_BASE_URL = "/api/betlehulu";

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "multipart/form-data",
  },
});

// export const registerLandlord = async (formData) => {
//   const form = new FormData();

//   // Append text fields
//   form.append("firstName", formData.firstName);
//   form.append("lastName", formData.lastName);
//   form.append("username", formData.username);
//   form.append("email", formData.email);
//   form.append("password", formData.password);
//   form.append("passwordConfirm", formData.confirmPassword);
//   form.append("phoneNumber", formData.phoneNumber);
//   form.append("role", "Landlord");

//   // Append files if they exist
//   if (formData.profilePicture) {
//     form.append("profilePicture", formData.profilePicture);
//   }
//   if (formData.idPhotoFront) {
//     form.append("idPhotoFront", formData.idPhotoFront);
//   }
//   if (formData.idPhotoBack) {
//     form.append("idPhotoBack", formData.idPhotoBack);
//   }

//   const response = await api.post("/User/signUp", form);
//   return response.data;
// };
