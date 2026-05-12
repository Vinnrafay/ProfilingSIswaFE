import { useRouter } from "expo-router";
import * as SecureStore from "expo-secure-store";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import axiosClient from "../api/axiosClient";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email || !password)
      return Alert.alert("Error", "Email dan Kata Sandi wajib diisi!");

    setIsLoading(true);
    try {
      const response = await axiosClient.post("/login", { email, password });

      if (response.status === 200) {
        await SecureStore.deleteItemAsync("userToken");
        await SecureStore.setItemAsync("userToken", response.data.token);
        router.replace("/(tabs)");
      }
    } catch (error: any) {
      Alert.alert("Login Gagal", "Email atau Kata Sandi salah!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Container Utama untuk Shadow Kartu */}
      <View style={styles.cardShadow}>
        <View style={styles.loginCard}>
          {/* Header Biru Gelap */}
          <View style={styles.cardHeader}>
            <Text style={styles.headerTitle}>🎓 MASUK</Text>
          </View>

          {/* Form Body */}
          <View style={styles.cardBody}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="siswa@smkpesat.sch.id"
              placeholderTextColor="#BDC3C7"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
            />

            <Text style={styles.label}>Kata Sandi</Text>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.inputInner}
                placeholder="••••••••"
                placeholderTextColor="#BDC3C7"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />
              {/* Gunakan TouchableOpacity agar bisa diklik */}
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Text style={styles.eyeIcon}>{showPassword ? "👁️‍🗨️" : "👁️"}</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity>
              <Text style={styles.forgotText}>Lupa kata sandi?</Text>
            </TouchableOpacity>

            {/* Tombol dengan Shadow Kaku */}
            <View style={styles.buttonShadow}>
              <TouchableOpacity
                style={styles.loginBtn}
                onPress={handleLogin}
                disabled={isLoading}>
                {isLoading ? (
                  <ActivityIndicator color="#000" />
                ) : (
                  <Text style={styles.loginBtnText}>MASUK</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>

      <Text style={styles.systemFooterText}>
        SISTEM PROFILING SISWA SMK PESAT
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#D1D5DB",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  // Efek Bayangan Hitam di Belakang Kartu Putih
  cardShadow: {
    backgroundColor: "#000",
    paddingBottom: 6,
    paddingRight: 6,
    width: "100%",
    maxWidth: 340,
  },
  loginCard: {
    backgroundColor: "#FFF",
    borderWidth: 2,
    borderColor: "#000",
    width: "100%",
  },
  cardHeader: {
    backgroundColor: "#253341",
    padding: 16,
    borderBottomWidth: 2,
    borderColor: "#000",
    flexDirection: "row",
    alignItems: "center",
  },
  headerTitle: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
    letterSpacing: 1,
  },
  cardBody: {
    padding: 20,
  },
  label: {
    fontWeight: "bold",
    marginBottom: 6,
    fontSize: 13,
    color: "#000",
  },
  input: {
    borderWidth: 2,
    borderColor: "#000",
    padding: 12,
    marginBottom: 18,
    fontSize: 14,
    backgroundColor: "#FFF",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#000",
    marginBottom: 18,
  },
  inputInner: {
    flex: 1,
    padding: 12,
    fontSize: 14,
  },
  eyeIcon: {
    paddingHorizontal: 12,
    fontSize: 18,
  },
  forgotText: {
    color: "#FF7F50",
    fontWeight: "bold",
    fontSize: 12,
    marginBottom: 24,
  },
  // Efek Bayangan Hitam di Belakang Tombol Oranye
  buttonShadow: {
    backgroundColor: "#000",
    paddingBottom: 4,
    paddingRight: 4,
  },
  loginBtn: {
    backgroundColor: "#FF7F50",
    padding: 14,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#000",
  },
  loginBtnText: {
    fontWeight: "900",
    fontSize: 16,
    color: "#000",
    letterSpacing: 1,
  },
  systemFooterText: {
    textAlign: "center",
    marginTop: 30,
    fontWeight: "500",
    color: "#555",
    letterSpacing: 2,
    fontSize: 11,
    fontFamily: "monospace", // Agar sesuai dengan gaya "Terminal/System" di Figma
  },
});
