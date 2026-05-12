import React from "react";
import { DrawerActions } from "@react-navigation/native";
import { useNavigation } from "expo-router";
import { Menu } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function AcademicRecordsScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
          <Menu color="#111" size={24} strokeWidth={2.5} />
        </Pressable>
        <Text style={styles.topBarTitle}>ACADEMIC RECORDS</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.text}>Academic Records</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#7A7A7A",
  },
  topBar: {
    height: 66,
    borderBottomWidth: 3,
    borderBottomColor: "#000",
    backgroundColor: "#E8E8E8",
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  topBarTitle: {
    fontSize: 14,
    fontWeight: "900",
    color: "#111",
    letterSpacing: 1,
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: "#111",
    fontSize: 20,
    fontWeight: "900",
  },
});
