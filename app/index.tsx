import { useRouter } from "expo-router";
import React from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function WelcomePage() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.headerLogo}>🎓 SMK Pesat</Text>

        <View style={styles.textWrapper}>
          <Text style={styles.title}>Profiling &</Text>
          <Text style={styles.title}>Portofolio Siswa</Text>
          <Text style={styles.description}>
            Lacak prestasi, nilai, dan portofolio kamu dalam satu platform.
          </Text>
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.button, styles.btnOrange]}
          onPress={() => router.push("/login")}>
          <Text style={styles.btnText}>MASUK KE PORTAL</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.btnWhite]}>
          <Text style={styles.btnText}>Lihat Profil Publik Siswa</Text>
        </TouchableOpacity>

        <Text style={styles.versionText}>v1.0 • SMK Pesat</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#253341" },
  content: { flex: 1, padding: 30, justifyContent: "center" },
  headerLogo: {
    color: "white",
    fontWeight: "bold",
    fontSize: 24,
    position: "absolute",
    top: 60,
    left: 30,
  },
  textWrapper: { marginTop: 40 },
  title: { color: "white", fontSize: 42, fontWeight: "900", lineHeight: 45 },
  description: {
    color: "#BDC3C7",
    fontSize: 16,
    marginTop: 15,
    lineHeight: 24,
  },
  footer: {
    backgroundColor: "#E0E0E0",
    padding: 25,
    borderTopWidth: 4,
    borderColor: "#000",
  },
  button: {
    padding: 18,
    borderWidth: 3,
    borderColor: "#000",
    alignItems: "center",
    marginBottom: 15,
    // Efek Shadow Neo-Brutalism
    elevation: 0,
    shadowColor: "#000",
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  btnOrange: { backgroundColor: "#FF7F50" },
  btnWhite: { backgroundColor: "#FFF" },
  btnText: { fontWeight: "bold", fontSize: 16 },
  versionText: {
    textAlign: "center",
    fontSize: 12,
    color: "#7F8C8D",
    marginTop: 5,
    fontFamily: "monospace",
  },
});
