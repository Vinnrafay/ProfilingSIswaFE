import { DrawerActions, useFocusEffect } from "@react-navigation/native";
import { useNavigation, useRouter } from "expo-router";
import {
  Award,
  BarChart2,
  BookOpen,
  Folder,
  GraduationCap,
  Menu,
  Trophy,
  User,
} from "lucide-react-native";
import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import axiosClient from "../../api/axiosClient";
import { fetchPortfolios } from "../../lib/portfolio-api";

export default function DashboardIndex() {
  const navigation = useNavigation();
  const router = useRouter();
  const [userData, setUserData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [portfolioCount, setPortfolioCount] = useState(0);

  const fetchProfile = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await axiosClient.get("/profile");
      const payload = response?.data?.data ?? response?.data;
      setUserData(payload ?? null);
    } catch (error) {
      setUserData(null);
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      fetchProfile();

      const loadPortfolioSummary = async () => {
        try {
          const list = await fetchPortfolios();
          setPortfolioCount(list.length);
        } catch (error) {
          setPortfolioCount(0);
        }
      };

      loadPortfolioSummary();
    }, [fetchProfile]),
  );

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#FF7F50" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Atas dengan Lucide Icon */}
      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
          <Menu color="#FFF" size={32} strokeWidth={3} />
        </TouchableOpacity>

        <Text style={styles.topBarTitle}>STUDENT PROFILE</Text>

        <View style={styles.topBarIconShadow}>
          <View style={styles.topBarIcon}>
            <GraduationCap color="#253341" size={20} strokeWidth={2.5} />
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Card Profil Utama */}
        <View style={styles.mainCardShadow}>
          <View style={styles.mainCard}>
            <View style={styles.avatarBoxShadow}>
              <View style={styles.avatarBox}>
                <Image
                  source={{
                    uri:
                      userData?.avatar ||
                      "https://api.dicebear.com/7.x/adventurer/png?seed=Budi",
                  }}
                  style={styles.avatarImage}
                />
              </View>
            </View>
            <View style={styles.mainInfo}>
              <Text style={styles.welcomeTxt}>Selamat datang,</Text>
              <Text style={styles.nameTxt}>
                {userData?.name ?? userData?.nama ?? "Siswa"}
              </Text>
              <Text style={styles.classTxt}>XI RPL - Web Dev</Text>
            </View>
          </View>
        </View>

        {/* Statistik Row (Sesuai Foto) */}
        <View style={styles.row}>
          <TouchableOpacity
            style={styles.boxShadow}
            onPress={() => router.push("/(tabs)/portfolio")}>
            <View style={styles.statBox}>
              <Text style={styles.statNum}>{portfolioCount}</Text>
              <Text style={styles.statLabel}>PORTOFOLIO</Text>
            </View>
          </TouchableOpacity>
          <View style={styles.boxShadow}>
            <View style={styles.statBox}>
              <Text style={styles.statNum}>3</Text>
              <Text style={styles.statLabel}>SERTIFIKASI</Text>
            </View>
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.boxShadow}>
            <View style={styles.statBox}>
              <Text style={styles.statNum}>5</Text>
              <Text style={styles.statLabel}>PRESTASI</Text>
            </View>
          </View>
          <View style={styles.boxShadow}>
            <View style={styles.statBox}>
              <Text style={styles.statNum}>85</Text>
              <Text style={styles.statLabel}>RATA NILAI</Text>
            </View>
          </View>
        </View>

        {/* Progres Bar (Sesuai Foto) */}
        <View style={styles.boxShadowFull}>
          <View style={styles.progressCard}>
            <View style={styles.progressTextRow}>
              <Text style={styles.progressLabel}>Kelengkapan Profil</Text>
              <Text style={styles.progressPercent}>80%</Text>
            </View>
            <View style={styles.progressBarBg}>
              <View style={styles.progressBarFill} />
            </View>
          </View>
        </View>

        {/* Menu Grid dengan Ikon Lucide */}
        <View style={styles.row}>
          <TouchableOpacity
            style={styles.menuShadow}
            onPress={() => router.push("/(tabs)/profile")}>
            <View style={styles.menuBox}>
              <User color="#000" size={32} strokeWidth={2.5} />
              <Text style={styles.menuLabel}>PROFIL</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.menuShadow}
            onPress={() => router.push("/attendance")}>
            <View style={styles.menuBox}>
              <BarChart2 color="#000" size={32} strokeWidth={2.5} />
              <Text style={styles.menuLabel}>NILAI</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TouchableOpacity
            style={styles.menuShadow}
            onPress={() => router.push("/(tabs)/portfolio")}>
            <View style={styles.menuBox}>
              <Folder color="#000" size={32} strokeWidth={2.5} />
              <Text style={styles.menuLabel}>PORTOFOLIO</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.menuShadow}
            onPress={() => router.push("/prestasi")}>
            <View style={styles.menuBox}>
              <Trophy color="#000" size={32} strokeWidth={2.5} />
              <Text style={styles.menuLabel}>PRESTASI</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TouchableOpacity
            style={styles.menuShadow}
            onPress={() => router.push("/sertifikasi")}>
            <View style={styles.menuBox}>
              <Award color="#000" size={32} strokeWidth={2.5} />
              <Text style={styles.menuLabel}>SERTIFIKASI</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.menuShadow}
            onPress={() => router.push("/cis")}>
            <View style={styles.menuBox}>
              <BookOpen color="#000" size={32} strokeWidth={2.5} />
              <Text style={styles.menuLabel}>CIS</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#D1D5DB" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  topBar: {
    backgroundColor: "#253341",
    paddingHorizontal: 20,
    height: 110,
    paddingTop: 45,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 4,
    borderColor: "#000",
  },
  topBarTitle: {
    color: "#FFF",
    fontWeight: "900",
    fontSize: 18,
    letterSpacing: 1.5,
  },
  topBarIconShadow: {
    backgroundColor: "#000",
    paddingBottom: 3,
    paddingRight: 3,
  },
  topBarIcon: {
    backgroundColor: "#FFF",
    padding: 6,
    borderWidth: 2,
    borderColor: "#000",
  },
  scrollContainer: { padding: 20, paddingBottom: 40 },
  mainCardShadow: {
    backgroundColor: "#FF7F50",
    paddingBottom: 6,
    paddingRight: 6,
    marginBottom: 20,
  },
  mainCard: {
    backgroundColor: "#253341",
    flexDirection: "row",
    padding: 20,
    borderWidth: 3,
    borderColor: "#000",
  },
  avatarBoxShadow: {
    backgroundColor: "#000",
    paddingBottom: 4,
    paddingRight: 4,
  },
  avatarBox: {
    width: 85,
    height: 85,
    backgroundColor: "#FFF",
    borderWidth: 3,
    borderColor: "#FF7F50",
  },
  avatarImage: { width: "100%", height: "100%" },
  mainInfo: { marginLeft: 5, justifyContent: "center" },
  welcomeTxt: { color: "#BDC3C7", fontSize: 14 },
  nameTxt: {
    color: "#FFF",
    fontSize: 20,
    fontWeight: "900",
  },
  classTxt: { color: "#FF7F50", fontWeight: "900", fontSize: 16 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  boxShadow: {
    backgroundColor: "#000",
    paddingBottom: 6,
    paddingRight: 6,
    flex: 0.47,
  },
  boxShadowFull: {
    backgroundColor: "#000",
    paddingBottom: 6,
    paddingRight: 6,
    marginBottom: 20,
  },
  statBox: {
    backgroundColor: "#FFF",
    padding: 15,
    borderWidth: 3,
    borderColor: "#000",
  },
  statNum: { fontSize: 26, fontWeight: "900", color: "#FF7F50" },
  statLabel: { fontSize: 12, fontWeight: "900", color: "#000", marginTop: 4 },
  progressCard: {
    backgroundColor: "#FFF",
    padding: 20,
    borderWidth: 3,
    borderColor: "#000",
  },
  progressTextRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  progressLabel: { fontWeight: "900", fontSize: 14 },
  progressPercent: { fontWeight: "900", color: "#FF7F50" },
  progressBarBg: {
    height: 30,
    backgroundColor: "#253341",
    borderWidth: 3,
    borderColor: "#000",
  },
  progressBarFill: {
    height: "100%",
    width: "80%",
    backgroundColor: "#FF7F50",
    borderRightWidth: 3,
    borderColor: "#000",
  },
  menuShadow: {
    backgroundColor: "#000",
    paddingBottom: 6,
    paddingRight: 6,
    flex: 0.47,
  },
  menuBox: {
    backgroundColor: "#FFF",
    paddingVertical: 40,
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#000",
  },
  menuLabel: {
    fontWeight: "900",
    fontSize: 14,
    letterSpacing: 1,
    marginTop: 15,
  },
});
