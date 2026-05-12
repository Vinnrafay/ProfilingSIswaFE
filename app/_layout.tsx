import type { DrawerContentComponentProps } from "@react-navigation/drawer";
import { DrawerContentScrollView } from "@react-navigation/drawer";
import * as SecureStore from "expo-secure-store";
import { useRouter, useSegments } from "expo-router";
import { Drawer } from "expo-router/drawer";
import {
  BookOpenCheck,
  CalendarCheck2,
  FileText,
  FolderOpen,
  KeyRound,
  LayoutGrid,
  LogOut,
  Medal,
  Trophy,
  Wrench,
} from "lucide-react-native";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Image, Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import axiosClient from "../api/axiosClient";

type DrawerItemConfig = {
  key: string;
  label: string;
  href: string;
  icon: React.ComponentType<{
    color?: string;
    size?: number;
    strokeWidth?: number;
  }>;
};

const DRAWER_ITEMS: DrawerItemConfig[] = [
  {
    key: "dashboard",
    label: "DASHBOARD",
    href: "/(tabs)",
    icon: LayoutGrid,
  },
  {
    key: "academic",
    label: "ACADEMIC RECORDS",
    href: "/academic-records",
    icon: BookOpenCheck,
  },
  {
    key: "attendance",
    label: "ATTENDANCE",
    href: "/attendance",
    icon: CalendarCheck2,
  },
  { key: "skills", label: "SKILLS LAB", href: "/skills-lab", icon: Wrench },
  {
    key: "portfolio",
    label: "PORTOFOLIO",
    href: "/(tabs)/portfolio",
    icon: FolderOpen,
  },
  { key: "prestasi", label: "PRESTASI", href: "/prestasi", icon: Trophy },
  {
    key: "sertifikasi",
    label: "SERTIFIKASI",
    href: "/sertifikasi",
    icon: Medal,
  },
  { key: "cis", label: "CIS", href: "/cis", icon: FileText },
  {
    key: "password",
    label: "GANTI PASSWORD",
    href: "/ganti-password",
    icon: KeyRound,
  },
];

function CustomDrawerContent(props: DrawerContentComponentProps) {
  const router = useRouter();
  const segments = useSegments();
  const segmentKey = segments.join("/");
  const [profile, setProfile] = useState<Record<string, unknown> | null>(null);
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const fetchProfile = useCallback(async () => {
    try {
      const response = await axiosClient.get("/profile");
      const payload = response?.data?.data ?? response?.data;
      if (payload && typeof payload === "object") {
        setProfile(payload as Record<string, unknown>);
      } else {
        setProfile(null);
      }
    } catch (error) {
      setProfile(null);
      console.error("Drawer profile fetch failed:", error);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);
  useEffect(() => {
    fetchProfile();
  }, [fetchProfile, segmentKey]);

  const profileView = useMemo(() => {
    const pickString = (keys: string[], fallback: string) => {
      for (const key of keys) {
        const value = profile?.[key];
        if (typeof value === "string" && value.trim().length > 0) {
          return value.trim();
        }
        if (typeof value === "number") {
          return String(value);
        }
      }
      return fallback;
    };

    return {
      name: pickString(["name", "nama"], "Budi Santoso"),
      nis: pickString(["nis", "student_id", "student_number"], "12903482"),
      kelas: pickString(["kelas", "class_name", "class"], "Kelas XI RPL"),
      jurusan: pickString(["jurusan", "major", "major_name"], "Web Dev"),
      avatarUrl: pickString(
        ["avatar_url", "avatar", "photo_url", "photo", "profile_photo"],
        "https://api.dicebear.com/7.x/adventurer/png?seed=Budi",
      ),
    };
  }, [profile]);

  const currentLeafSegment = segments[segments.length - 1] ?? "";
  const isInsideTabs = segments[0] === "(tabs)";
  const currentTabSegment = isInsideTabs ? segments[1] ?? "index" : "";
  const isPortfolioFlow =
    segments[0] === "portfolio" ||
    (segments[0] === "(tabs)" && segments[1] === "portfolio");

  const onDrawerItemPress = (item: DrawerItemConfig) => {
    router.push(item.href as never);
    props.navigation.closeDrawer();
  };

  const handleConfirmLogout = async () => {
    try {
      setIsLoggingOut(true);
      setProfile(null);
      await SecureStore.deleteItemAsync("userToken");
      setLogoutModalVisible(false);
      props.navigation.closeDrawer();
      router.replace("/login");
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <View style={styles.root}>
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.profilePanel}>
          <View style={styles.avatarFrame}>
            <Image
              source={{ uri: profileView.avatarUrl }}
              style={styles.avatar}
            />
          </View>
          <Text style={styles.userName}>{profileView.name}</Text>
          <Text style={styles.userNis}>NIS: {profileView.nis}</Text>

          <View style={styles.badgeRow}>
            <View style={[styles.badge, styles.badgeOrange]}>
              <Text style={[styles.badgeText, styles.badgeTextDark]}>
                {profileView.kelas}
              </Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{profileView.jurusan}</Text>
            </View>
          </View>
        </View>

        <View style={styles.menuList}>
          {DRAWER_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.key === "dashboard"
                ? isInsideTabs && currentTabSegment === "index"
                : item.key === "portfolio"
                  ? isPortfolioFlow
                  : currentLeafSegment === item.key ||
                    item.href === `/${currentLeafSegment}`;
            const rowContent = (
              <>
                <Icon color="#111" size={18} strokeWidth={2.5} />
                <Text
                  style={[styles.menuText, isActive && styles.menuTextActive]}>
                  {item.label}
                </Text>
              </>
            );

            if (isActive) {
              return (
                <View key={item.key} style={styles.activeOuter}>
                  <Pressable
                    onPress={() => onDrawerItemPress(item)}
                    style={[styles.menuRow, styles.menuRowActive]}>
                    {rowContent}
                  </Pressable>
                </View>
              );
            }

            return (
              <Pressable
                key={item.key}
                onPress={() => onDrawerItemPress(item)}
                style={styles.menuRow}>
                {rowContent}
              </Pressable>
            );
          })}
        </View>
      </DrawerContentScrollView>

      <View style={styles.footer}>
        <Pressable
          style={styles.logoutButton}
          onPress={() => setLogoutModalVisible(true)}>
          <LogOut color="#C71C22" size={18} strokeWidth={2.5} />
          <Text style={styles.logoutText}>KELUAR</Text>
        </Pressable>
        <Text style={styles.versionText}>v1.0.4 - BRUTAL</Text>
      </View>

      <Modal
        transparent
        animationType="fade"
        visible={logoutModalVisible}
        onRequestClose={() => setLogoutModalVisible(false)}>
        <View style={styles.logoutOverlay}>
          <View style={styles.logoutModal}>
            <View style={styles.logoutIconWrap}>
              <LogOut color="#8F2A13" size={18} strokeWidth={2.5} />
            </View>
            <Text style={styles.logoutTitle}>Keluar dari Akun?</Text>
            <Text style={styles.logoutSubtitle}>
              Kamu akan keluar dari portal siswa SMK Pesat.
            </Text>
            <View style={styles.logoutActions}>
              <Pressable
                style={styles.logoutCancelButton}
                onPress={() => setLogoutModalVisible(false)}
                disabled={isLoggingOut}>
                <Text style={styles.logoutCancelText}>BATAL</Text>
              </Pressable>
              <Pressable
                style={styles.logoutConfirmButton}
                onPress={handleConfirmLogout}
                disabled={isLoggingOut}>
                <Text style={styles.logoutConfirmText}>
                  {isLoggingOut ? "KELUAR..." : "YA, KELUAR"}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenOptions={{
          headerShown: false,
          drawerType: "front",
          drawerStyle: styles.drawerStyle,
          sceneStyle: { backgroundColor: "#7A7A7A" },
        }}>
        <Drawer.Screen
          name="index"
          options={{ drawerItemStyle: { display: "none" } }}
        />
        <Drawer.Screen
          name="login"
          options={{ drawerItemStyle: { display: "none" } }}
        />
        <Drawer.Screen
          name="(tabs)"
          options={{ drawerItemStyle: { display: "none" } }}
        />
        <Drawer.Screen
          name="portfolio/create"
          options={{ drawerItemStyle: { display: "none" } }}
        />
        <Drawer.Screen
          name="portfolio/success"
          options={{ drawerItemStyle: { display: "none" } }}
        />
        <Drawer.Screen
          name="portfolio/[id]"
          options={{ drawerItemStyle: { display: "none" } }}
        />
        <Drawer.Screen
          name="portfolio/[id]/edit"
          options={{ drawerItemStyle: { display: "none" } }}
        />
        <Drawer.Screen
          name="academic-records"
          options={{ drawerItemStyle: { display: "none" } }}
        />
        <Drawer.Screen
          name="attendance"
          options={{ drawerItemStyle: { display: "none" } }}
        />
        <Drawer.Screen
          name="skills-lab"
          options={{ drawerItemStyle: { display: "none" } }}
        />
        <Drawer.Screen
          name="prestasi"
          options={{ drawerItemStyle: { display: "none" } }}
        />
        <Drawer.Screen
          name="sertifikasi"
          options={{ drawerItemStyle: { display: "none" } }}
        />
        <Drawer.Screen
          name="cis"
          options={{ drawerItemStyle: { display: "none" } }}
        />
        <Drawer.Screen
          name="ganti-password"
          options={{ drawerItemStyle: { display: "none" } }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  drawerStyle: {
    width: "82%",
    backgroundColor: "#E8E8E8",
    borderRightWidth: 6,
    borderRightColor: "#000",
  },
  root: {
    flex: 1,
    backgroundColor: "#E8E8E8",
  },
  scrollContent: {
    paddingTop: 0,
    paddingBottom: 24,
  },
  profilePanel: {
    backgroundColor: "#243A4A",
    borderBottomWidth: 4,
    borderBottomColor: "#000",
    alignItems: "center",
    paddingTop: 34,
    paddingBottom: 24,
    paddingHorizontal: 14,
  },
  avatarFrame: {
    width: 98,
    height: 98,
    borderWidth: 4,
    borderColor: "#FF7B46",
    backgroundColor: "#D9D9D9",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  avatar: {
    width: 84,
    height: 84,
  },
  userName: {
    color: "#F2F2F2",
    fontSize: 43 / 2,
    fontWeight: "900",
    letterSpacing: 0.2,
  },
  userNis: {
    color: "#FF7B46",
    fontSize: 31 / 2,
    fontWeight: "900",
    marginTop: 2,
    letterSpacing: 1.2,
  },
  badgeRow: {
    marginTop: 16,
    flexDirection: "row",
    gap: 10,
  },
  badge: {
    borderWidth: 3,
    borderColor: "#000",
    backgroundColor: "#1D2731",
    paddingVertical: 6,
    paddingHorizontal: 12,
    minWidth: 104,
    alignItems: "center",
  },
  badgeOrange: {
    backgroundColor: "#FF7B46",
  },
  badgeText: {
    color: "#F5F5F5",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 0.7,
  },
  badgeTextDark: {
    color: "#111",
  },
  menuList: {
    paddingTop: 6,
  },
  menuRow: {
    height: 54,
    borderBottomWidth: 2,
    borderBottomColor: "#1B1B1B",
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingHorizontal: 16,
    backgroundColor: "#E8E8E8",
  },
  menuText: {
    color: "#0F0F0F",
    fontSize: 15 / 1.1,
    fontWeight: "900",
    letterSpacing: 1.1,
  },
  activeOuter: {
    paddingHorizontal: 8,
    paddingVertical: 8,
    borderBottomWidth: 2,
    borderBottomColor: "#1B1B1B",
  },
  menuRowActive: {
    borderWidth: 3,
    borderColor: "#000",
    borderBottomWidth: 3,
    backgroundColor: "#FF7B46",
    height: 54,
  },
  menuTextActive: {
    color: "#000",
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 18,
    borderTopWidth: 4,
    borderTopColor: "#000",
    paddingTop: 14,
    backgroundColor: "#E8E8E8",
  },
  logoutButton: {
    height: 46,
    borderWidth: 3,
    borderColor: "#B21217",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 10,
    backgroundColor: "#EFEFEF",
  },
  logoutText: {
    color: "#C71C22",
    fontSize: 26 / 2,
    fontWeight: "900",
    letterSpacing: 1.3,
  },
  versionText: {
    marginTop: 14,
    textAlign: "center",
    color: "#727272",
    fontSize: 14,
    letterSpacing: 1,
  },
  logoutOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.25)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  logoutModal: {
    width: "100%",
    borderWidth: 4,
    borderColor: "#111",
    backgroundColor: "#F4F4F4",
    paddingHorizontal: 20,
    paddingVertical: 22,
    shadowColor: "#000",
    shadowOpacity: 0.22,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
    elevation: 9,
  },
  logoutIconWrap: {
    width: 68,
    height: 68,
    borderWidth: 3,
    borderColor: "#111",
    backgroundColor: "#FF7B46",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  logoutTitle: {
    color: "#1C1C1F",
    fontWeight: "900",
    fontSize: 38 / 2,
  },
  logoutSubtitle: {
    marginTop: 8,
    color: "#4B4E55",
    fontSize: 16 / 1.1,
    lineHeight: 24,
  },
  logoutActions: {
    marginTop: 20,
    flexDirection: "row",
    gap: 10,
  },
  logoutCancelButton: {
    flex: 1,
    height: 44,
    borderWidth: 3,
    borderColor: "#111",
    backgroundColor: "#F4F4F4",
    alignItems: "center",
    justifyContent: "center",
  },
  logoutConfirmButton: {
    flex: 1,
    height: 44,
    borderWidth: 3,
    borderColor: "#111",
    backgroundColor: "#243E4F",
    alignItems: "center",
    justifyContent: "center",
  },
  logoutCancelText: {
    color: "#21242A",
    fontWeight: "900",
    letterSpacing: 1,
  },
  logoutConfirmText: {
    color: "#E8F2F7",
    fontWeight: "900",
    letterSpacing: 1,
  },
});
