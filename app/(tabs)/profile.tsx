import { useFocusEffect } from "@react-navigation/native";
import { useRouter } from "expo-router";
import { ArrowLeft, GraduationCap, Pencil, Share2 } from "lucide-react-native";
import React, { useCallback, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import axiosClient from "../../api/axiosClient";

type ProfileData = Record<string, unknown> | null;

function pickString(data: ProfileData, keys: string[], fallback: string) {
  for (const key of keys) {
    const value = data?.[key];
    if (typeof value === "string" && value.trim()) return value.trim();
    if (typeof value === "number") return String(value);
  }
  return fallback;
}

export default function ProfileScreen() {
  const router = useRouter();
  const [profile, setProfile] = useState<ProfileData>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchProfile = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await axiosClient.get("/profile");
      const payload = response?.data?.data ?? response?.data;
      if (payload && typeof payload === "object") {
        setProfile(payload as Record<string, unknown>);
      } else {
        setProfile(null);
      }
    } catch {
      setProfile(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchProfile();
    }, [fetchProfile]),
  );

  const view = useMemo(
    () => ({
      name: pickString(profile, ["name", "nama"], "ALYA RAHMAWATI"),
      nis: pickString(profile, ["nis", "student_id", "student_number"], "12903482"),
      status: pickString(profile, ["status"], "AKTIF"),
      kelas: pickString(profile, ["kelas", "class_name", "class"], "KELAS XI RPL"),
      jurusan: pickString(profile, ["jurusan", "major", "major_name"], "Web Dev"),
      birthPlaceDate: pickString(
        profile,
        ["tempat_tgl_lahir", "birth_place_date", "tanggal_lahir", "ttl"],
        "Bandung, 15 Agustus 2005",
      ),
      religion: pickString(profile, ["agama", "religion"], "Islam"),
      gender: pickString(profile, ["jenis_kelamin", "gender"], "Perempuan"),
      address: pickString(
        profile,
        ["alamat", "address"],
        "Jl. Merdeka No. 45, Kecamatan Sumur Bandung, Kota Bandung, Jawa Barat 40111",
      ),
      phone: pickString(profile, ["no_telepon", "phone", "nomor_hp"], "+62 812-3456-7890"),
      instagram: pickString(profile, ["instagram"], "@alyarahma"),
      linkedin: pickString(profile, ["linkedin"], "in/alyarahma"),
      github: pickString(profile, ["github"], "github.com/alyar"),
      avatarUrl: pickString(
        profile,
        ["avatar_url", "avatar", "photo_url", "photo", "profile_photo"],
        "https://api.dicebear.com/7.x/adventurer/png?seed=alya",
      ),
    }),
    [profile],
  );

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#FF7B46" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Pressable onPress={() => router.replace("/(tabs)")}>
          <ArrowLeft color="#EFEFEF" size={24} strokeWidth={2.7} />
        </Pressable>
        <Text style={styles.topBarTitle}>STUDENT PROFILE</Text>
        <View style={styles.topBarIcon}>
          <GraduationCap color="#1B1F25" size={18} strokeWidth={2.2} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.profileCard}>
          <View style={styles.avatarWrap}>
            <Image source={{ uri: view.avatarUrl }} style={styles.avatar} />
            <Pressable style={styles.avatarEditBtn}>
              <Pencil color="#1A1A1A" size={16} strokeWidth={2.4} />
            </Pressable>
          </View>

          <Text style={styles.nameText}>{view.name.toUpperCase()}</Text>
          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>{view.status.toUpperCase()}</Text>
          </View>
          <View style={styles.nisBadge}>
            <Text style={styles.nisText}>NIS: {view.nis}</Text>
          </View>

          <View style={styles.chipsRow}>
            <View style={[styles.chip, styles.chipOrange]}>
              <Text style={styles.chipDarkText}>{view.jurusan.toUpperCase()}</Text>
            </View>
            <View style={styles.chip}>
              <Text style={styles.chipLightText}>{view.kelas.toUpperCase()}</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionHeaderText}>DATA DIRI</Text>
          </View>
          <View style={styles.sectionBody}>
            <ProfileField label="TEMPAT, TGL LAHIR" value={view.birthPlaceDate} />
            <ProfileField label="AGAMA" value={view.religion} />
            <ProfileField label="JENIS KELAMIN" value={view.gender} />
            <ProfileField label="ALAMAT" value={view.address} />
            <ProfileField label="NO. TELEPON" value={view.phone} />
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
              <Share2 color="#DBE9F2" size={16} strokeWidth={2.4} />
              <Text style={styles.sectionHeaderText}>SOSIAL MEDIA</Text>
            </View>
          </View>
          <View style={styles.sectionBody}>
            <SocialItem title="INSTAGRAM" value={view.instagram} />
            <SocialItem title="LINKEDIN" value={view.linkedin} />
            <SocialItem title="GITHUB" value={view.github} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function ProfileField({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.fieldWrap}>
      <View style={styles.fieldLabelBox}>
        <Text style={styles.fieldLabel}>{label}</Text>
      </View>
      <Text style={styles.fieldValue}>{value}</Text>
    </View>
  );
}

function SocialItem({ title, value }: { title: string; value: string }) {
  return (
    <View style={styles.socialItem}>
      <View style={styles.socialIconBox}>
        <Text style={styles.socialIconText}>{">"}</Text>
      </View>
      <View>
        <Text style={styles.socialTitle}>{title}</Text>
        <Text style={styles.socialValue}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#D8D8D8" },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  topBar: {
    height: 74,
    borderBottomWidth: 3,
    borderBottomColor: "#111",
    backgroundColor: "#0F3448",
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  topBarTitle: { color: "#ECECEC", fontSize: 18, fontWeight: "900", letterSpacing: 0.4 },
  topBarIcon: {
    width: 40,
    height: 40,
    borderWidth: 2,
    borderColor: "#111",
    backgroundColor: "#F6F6F6",
    alignItems: "center",
    justifyContent: "center",
  },
  content: { padding: 14, paddingBottom: 100, gap: 14 },
  profileCard: {
    borderWidth: 4,
    borderColor: "#111",
    backgroundColor: "#F5F5F5",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 12,
  },
  avatarWrap: { position: "relative", marginBottom: 10 },
  avatar: {
    width: 180,
    height: 180,
    borderWidth: 4,
    borderColor: "#FF7B46",
    backgroundColor: "#203042",
  },
  avatarEditBtn: {
    position: "absolute",
    right: -10,
    bottom: -10,
    width: 54,
    height: 54,
    borderWidth: 3,
    borderColor: "#111",
    backgroundColor: "#FF7B46",
    alignItems: "center",
    justifyContent: "center",
  },
  nameText: { color: "#14161A", fontSize: 27, fontWeight: "900", letterSpacing: 0.4, textAlign: "center" },
  statusBadge: {
    marginTop: 8,
    borderWidth: 3,
    borderColor: "#0E5A44",
    backgroundColor: "#25D08F",
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  statusText: { color: "#06372B", fontWeight: "900", letterSpacing: 0.9 },
  nisBadge: {
    marginTop: 8,
    borderWidth: 3,
    borderColor: "#111",
    backgroundColor: "#1D435B",
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  nisText: { color: "#EDF4F8", fontWeight: "900", fontSize: 18, letterSpacing: 2.1 },
  chipsRow: { marginTop: 12, flexDirection: "row", gap: 8 },
  chip: {
    borderWidth: 3,
    borderColor: "#111",
    backgroundColor: "#1F2731",
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  chipOrange: { backgroundColor: "#FF7B46" },
  chipDarkText: { color: "#1A1A1A", fontWeight: "900", letterSpacing: 1 },
  chipLightText: { color: "#F5F5F5", fontWeight: "900", letterSpacing: 1 },
  section: { borderWidth: 4, borderColor: "#111", backgroundColor: "#F5F5F5" },
  sectionHeader: {
    height: 60,
    borderBottomWidth: 3,
    borderBottomColor: "#111",
    backgroundColor: "#16405B",
    justifyContent: "center",
    paddingHorizontal: 14,
  },
  sectionHeaderText: { color: "#DBE9F2", fontWeight: "900", fontSize: 14.5, letterSpacing: 2 },
  sectionBody: { padding: 12, gap: 10 },
  fieldWrap: { borderBottomWidth: 2, borderBottomColor: "#C6C6C6", paddingBottom: 10 },
  fieldLabelBox: { backgroundColor: "#E7E7E7", paddingHorizontal: 10, paddingVertical: 7, marginBottom: 8 },
  fieldLabel: { color: "#303338", fontWeight: "900", letterSpacing: 1.2 },
  fieldValue: { color: "#20242A", fontSize: 17.5, lineHeight: 32, fontWeight: "600" },
  socialItem: {
    borderWidth: 3,
    borderColor: "#111",
    backgroundColor: "#F7F7F7",
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  socialIconBox: {
    width: 52,
    height: 52,
    borderWidth: 2,
    borderColor: "#111",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EFEFEF",
  },
  socialIconText: { fontSize: 22, color: "#61656C", fontWeight: "900" },
  socialTitle: { color: "#2A2D32", fontWeight: "900", fontSize: 15.65, letterSpacing: 1.2 },
  socialValue: { color: "#3E444C", fontWeight: "600", fontSize: 15, marginTop: 3 },
});
