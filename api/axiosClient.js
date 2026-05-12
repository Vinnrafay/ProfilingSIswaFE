import axios from "axios";
import * as SecureStore from "expo-secure-store";

// Ganti baseURL sesuai dengan kondisimu:
// - Emulator Android: 'http://10.0.2.2:8000/api'
// - HP Fisik: 'http://IP_WIFI_KOMPUTERMU:8000/api' (contoh: http://192.168.1.5:8000/api)
const baseURL = "http://172.16.0.59:8000/api";

const axiosClient = axios.create({
  baseURL: baseURL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

axiosClient.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync("userToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosClient;
