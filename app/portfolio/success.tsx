import { useLocalSearchParams, useRouter } from "expo-router";
import { Check, ArrowRight } from "lucide-react-native";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function PortfolioSuccessScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();

  return (
    <View style={styles.container}>
      <View style={styles.checkOuter}>
        <View style={styles.checkInner}>
          <Check color="#111" size={70} strokeWidth={5} />
        </View>
      </View>

      <View style={styles.titleWrap}>
        <Text style={styles.title}>BERHASIL</Text>
        <Text style={styles.title}>DIUNGGAH!</Text>
      </View>

      <Text style={styles.subtitle}>Portofolio kamu telah tersimpan dalam sistem.</Text>

      <Pressable style={[styles.button, styles.buttonOrange]} onPress={() => router.replace("/(tabs)/portfolio")}>
        <Text style={styles.buttonTextDark}>KEMBALI KE LIST</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={() =>
          id
            ? router.replace(`/portfolio/${id}` as never)
            : router.replace("/(tabs)/portfolio")
        }>
        <Text style={styles.buttonTextDark}>LIHAT PORTOFOLIO</Text>
        <ArrowRight color="#111" size={16} strokeWidth={2.8} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E2E2E2",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  checkOuter: {
    backgroundColor: "#191A1D",
    transform: [{ rotate: "3deg" }],
    marginBottom: 26,
  },
  checkInner: {
    width: 128,
    height: 128,
    borderWidth: 3,
    borderColor: "#111",
    backgroundColor: "#FF7B46",
    alignItems: "center",
    justifyContent: "center",
    transform: [{ rotate: "-3deg" }],
  },
  titleWrap: {
    width: "100%",
    borderWidth: 3,
    borderColor: "#111",
    backgroundColor: "#F5F5F5",
    paddingVertical: 12,
    alignItems: "center",
    transform: [{ rotate: "-1deg" }],
  },
  title: {
    color: "#16171B",
    fontSize: 76 / 2,
    fontWeight: "900",
    lineHeight: 44,
  },
  subtitle: {
    marginTop: 24,
    color: "#444A52",
    fontSize: 18,
    lineHeight: 30,
    borderLeftWidth: 4,
    borderLeftColor: "#415969",
    paddingLeft: 14,
    width: "92%",
  },
  button: {
    marginTop: 22,
    width: "100%",
    height: 52,
    borderWidth: 3,
    borderColor: "#111",
    backgroundColor: "#ECECEC",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  buttonOrange: {
    backgroundColor: "#FF7B46",
  },
  buttonTextDark: {
    color: "#111",
    fontWeight: "900",
    fontSize: 14,
    letterSpacing: 1.2,
  },
});
