import { create } from "zustand";
import axios from "axios";

export const API_BASE = "http://localhost:8000";

export const useAuthStore = create((set, get) => ({
  user: null,
  token: localStorage.getItem("authToken") || null,
  userId: localStorage.getItem("authUserId") || null,
  initializing: true,

  fetchUserData: async () => {
    const { token, userId } = get();
    if (!token || !userId) {
      set({ initializing: false });
      return null;
    }
    try {
      const response = await axios.get(`${API_BASE}/user/users/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ user: response.data.data, initializing: false });
      return response.data.data;
    } catch (error) {
      console.error("Failed to load user data:", error);
      get().logout();
      set({ initializing: false });
      return null;
    }
  },

  login: async (data) => {
    const { token, userData } = data;
    try {
      localStorage.setItem("authToken", token);
      localStorage.setItem("authUserId", userData._id);
      set({ token, userId: userData._id, user: userData, initializing: false });
      await get().fetchUserData();
      return true;
    } catch (error) {
      console.error("Login failed:", error);
      return false;
    }
  },

  logout: () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("authUserId");
    set({ user: null, token: null, userId: null, initializing: false });
  },

  checkAuthentication: (navigate) => {
    const { token, userId } = get();
    if (!token || !userId) {
      navigate("/signin");
      return false;
    }
    return true;
  },
}));
