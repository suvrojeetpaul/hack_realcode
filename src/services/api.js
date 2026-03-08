import axios from "axios";

const API_BASE_URL = "https://card-auth.onrender.com";

export const analyzeTransactions = async (file) => {

  const formData = new FormData();
  formData.append("file", file);

  try {

    const response = await axios.post(
      `${API_BASE_URL}/analyze`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      }
    );

    return response.data;

  } catch (error) {

    console.error("API Error:", error);

    if (error.response && error.response.data) {
      throw new Error(error.response.data.error || "Server error");
    }

    throw new Error("Network error");
  }
};