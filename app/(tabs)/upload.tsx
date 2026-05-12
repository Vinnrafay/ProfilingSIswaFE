import React from "react";
import { useRouter } from "expo-router";
import { FolderPlus } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function UploadScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <FolderPlus color="#111" size={42} strokeWidth={2.4} />
        <Text style={styles.title}>UPLOAD PORTOFOLIO</Text>
        <Text style={styles.desc}>Buka form create untuk menambahkan proyek baru.</Text>
        <Pressable style={styles.button} onPress={() => router.push("/portfolio/create")}>
          <Text style={styles.buttonText}>BUKA FORM CREATE</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#DBDBDB",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  box: {
    width: "100%",
    borderWidth: 3,
    borderColor: "#111",
    backgroundColor: "#EFEFEF",
    alignItems: "center",
    paddingVertical: 28,
    paddingHorizontal: 18,
  },
  title: {
    marginTop: 14,
    color: "#111",
    fontSize: 28 / 2,
    fontWeight: "900",
    letterSpacing: 1.3,
  },
  desc: {
    marginTop: 10,
    color: "#444A52",
    textAlign: "center",
    fontSize: 16,
    lineHeight: 24,
  },
  button: {
    marginTop: 16,
    height: 50,
    borderWidth: 3,
    borderColor: "#111",
    backgroundColor: "#FF7B46",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
  },
  buttonText: {
    color: "#111",
    fontSize: 14,
    fontWeight: "900",
    letterSpacing: 1.2,
  },
});
