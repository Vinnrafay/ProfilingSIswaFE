import { useLocalSearchParams, useRouter } from "expo-router";
import { ArrowLeft, PencilLine, Share2, Trash2 } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import {
  deletePortfolio,
  fetchPortfolioById,
  type PortfolioViewItem,
} from "../../lib/portfolio-api";

export default function PortfolioDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [data, setData] = useState<PortfolioViewItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const loadDetail = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const result = await fetchPortfolioById(id);
        setData(result);
      } catch (error) {
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    loadDetail();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.emptyWrap}>
        <ActivityIndicator size="large" color="#FF7B46" />
      </View>
    );
  }

  if (!data) {
    return (
      <View style={styles.emptyWrap}>
        <Text style={styles.emptyText}>Project tidak ditemukan.</Text>
        <Pressable
          style={styles.backButton}
          onPress={() => router.replace("/(tabs)/portfolio")}>
          <Text style={styles.backButtonText}>Kembali ke Portfolio</Text>
        </Pressable>
      </View>
    );
  }

  const handleDelete = async () => {
    if (!id) return;
    try {
      setIsDeleting(true);
      await deletePortfolio(id);
      setDeleteModalVisible(false);
      router.replace("/(tabs)/portfolio");
    } catch (error: any) {
      const message =
        error?.response?.data?.message || "Gagal menghapus project.";
      Alert.alert("Gagal hapus", String(message));
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Pressable onPress={() => router.replace("/(tabs)/portfolio")}>
          <ArrowLeft color="#222" size={40} strokeWidth={2.7} />
        </Pressable>
        <Text style={styles.topTitle}>PROJECT_DETAILS</Text>
        <Share2 color="#222" size={22} strokeWidth={2.5} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.imageOuter}>
          <Image source={{ uri: data.thumbnail }} style={styles.image} />
        </View>

        <Text style={styles.title}>{data.title.toUpperCase()}</Text>

        <View style={styles.metaPills}>
          <View style={styles.metaPill}>
            <Text style={styles.metaPillText}>JENIS: {data.projectType}</Text>
          </View>
          <View style={styles.metaPill}>
            <Text style={styles.metaPillText}>DATE: {data.createdDate}</Text>
          </View>
        </View>

        <View style={styles.tagsRow}>
          <View style={[styles.tag, styles.tagOrange]}>
            <Text style={styles.tagTextDark}>
              {data.category.toUpperCase()}
            </Text>
          </View>
          <View style={[styles.tag, styles.tagGreen]}>
            <Text style={styles.tagTextLight}>GRADE {data.grade}</Text>
          </View>
          <View style={styles.tag}>
            <Text style={styles.tagTextDark}>
              {data.technologies.toUpperCase()}
            </Text>
          </View>
        </View>

        <View style={styles.sectionOuter}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionHeaderText}>DESKRIPSI PROYEK</Text>
          </View>
          <Text style={styles.sectionBody}>{data.description}</Text>
        </View>

        <View style={styles.sectionOuter}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionHeaderText}>TOOLS & TECHNOLOGY</Text>
          </View>
          {data.toolsText
            .split(",")
            .map((tool) => tool.trim())
            .filter(Boolean)
            .map((tool) => (
              <Text key={tool} style={styles.toolRow}>
                • {tool}
              </Text>
            ))}
        </View>

        <Pressable
          style={[styles.actionButton, styles.actionOrange]}
          onPress={() => router.push(`/portfolio/${data.id}/edit` as never)}>
          <PencilLine color="#111" size={16} strokeWidth={2.5} />
          <Text style={styles.actionButtonTextDark}>UPDATE PROJECT</Text>
        </Pressable>

        <Pressable style={styles.actionButton}>
          <Text style={styles.actionButtonTextDark}>UNDUH LAPORAN (PDF)</Text>
        </Pressable>

        <Pressable
          style={[styles.actionButton, styles.actionDelete]}
          onPress={() => setDeleteModalVisible(true)}>
          <Trash2 color="#F5F5F5" size={16} strokeWidth={2.5} />
          <Text style={styles.actionButtonTextLight}>HAPUS PROJECT</Text>
        </Pressable>
      </ScrollView>

      <Modal
        visible={deleteModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setDeleteModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCardOuter}>
            <View style={styles.modalHeader}>
              <View style={styles.modalTrashBox}>
                <Trash2 color="#F5F5F5" size={16} strokeWidth={2.5} />
              </View>
              <Text style={styles.modalTitle}>Hapus Proyek?</Text>
            </View>
            <View style={styles.modalBody}>
              <Text style={styles.modalText}>
                Apakah kamu yakin ingin menghapus proyek ini? Tindakan ini{" "}
                <Text style={styles.modalTextBold}>tidak dapat dibatalkan</Text>
                .
              </Text>
              <View style={styles.modalFileBox}>
                <Text style={styles.modalFileText}>{data.title}</Text>
              </View>
              <Pressable
                style={[styles.modalButton, styles.modalDeleteButton]}
                onPress={handleDelete}
                disabled={isDeleting}>
                <Text style={styles.modalDeleteText}>
                  {isDeleting ? "MENGHAPUS..." : "HAPUS PROYEK"}
                </Text>
              </Pressable>
              <Pressable
                style={styles.modalButton}
                onPress={() => setDeleteModalVisible(false)}
                disabled={isDeleting}>
                <Text style={styles.modalCancelText}>BATAL</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#CFCFD1" },
  topBar: {
    height: 62,
    borderBottomWidth: 3,
    borderBottomColor: "#111",
    backgroundColor: "#F1F1F1",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
  },
  topTitle: {
    color: "#18191F",
    fontWeight: "900",
    fontSize: 34 / 2,
    letterSpacing: 1,
  },
  content: { padding: 16, paddingBottom: 32 },
  imageOuter: {
    borderWidth: 4,
    borderColor: "#111",
    backgroundColor: "#FF7B46",
    padding: 4,
  },
  image: { width: "100%", height: 210, borderWidth: 3, borderColor: "#111" },
  title: {
    marginTop: 18,
    color: "#18191F",
    fontSize: 74 / 2,
    fontWeight: "900",
    lineHeight: 44,
  },
  metaPills: {
    marginTop: 12,
    flexDirection: "row",
    gap: 10,
    flexWrap: "wrap",
  },
  metaPill: {
    borderWidth: 3,
    borderColor: "#222",
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: "#EAEAEA",
  },
  metaPillText: {
    fontWeight: "900",
    color: "#333",
    fontSize: 14,
    letterSpacing: 1,
  },
  tagsRow: { marginTop: 12, flexDirection: "row", gap: 8, flexWrap: "wrap" },
  tag: {
    borderWidth: 3,
    borderColor: "#222",
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: "#EAEAEA",
  },
  tagOrange: { backgroundColor: "#FF7B46" },
  tagGreen: { backgroundColor: "#4EAF59" },
  tagTextDark: { color: "#1A1A1A", fontWeight: "900", fontSize: 15 / 1.2 },
  tagTextLight: { color: "#F7F7F7", fontWeight: "900", fontSize: 15 / 1.2 },
  sectionOuter: {
    marginTop: 16,
    borderWidth: 3,
    borderColor: "#111",
    backgroundColor: "#EDEDED",
    paddingBottom: 10,
  },
  sectionHeader: {
    height: 44,
    borderBottomWidth: 3,
    borderBottomColor: "#111",
    backgroundColor: "#243E4F",
    justifyContent: "center",
    paddingHorizontal: 12,
  },
  sectionHeaderText: {
    color: "#E3F0F7",
    fontWeight: "900",
    fontSize: 13,
    letterSpacing: 1.3,
  },
  sectionBody: {
    color: "#24272C",
    fontSize: 35 / 2,
    lineHeight: 34,
    paddingHorizontal: 14,
    paddingTop: 12,
    fontWeight: "500",
  },
  toolRow: {
    color: "#24272C",
    fontSize: 16,
    paddingHorizontal: 14,
    paddingTop: 11,
    fontWeight: "700",
  },
  actionButton: {
    height: 50,
    borderWidth: 3,
    borderColor: "#111",
    backgroundColor: "#EDEDED",
    marginTop: 16,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  actionDelete: {
    backgroundColor: "#A9241D",
  },
  actionOrange: { backgroundColor: "#FF7B46" },
  actionButtonTextDark: {
    color: "#1F2024",
    fontSize: 26 / 2,
    fontWeight: "900",
    letterSpacing: 1.2,
  },
  actionButtonTextLight: {
    color: "#F3F3F3",
    fontSize: 26 / 2,
    fontWeight: "900",
    letterSpacing: 1.2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(20,20,20,0.45)",
    alignItems: "center",
    justifyContent: "center",
    padding: 14,
  },
  modalCardOuter: {
    width: "100%",
    borderWidth: 4,
    borderColor: "#000",
    backgroundColor: "#EFEFEF",
  },
  modalHeader: {
    height: 80,
    borderBottomWidth: 3,
    borderBottomColor: "#000",
    backgroundColor: "#CE2B1F",
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  modalTrashBox: {
    width: 42,
    height: 42,
    borderWidth: 2,
    borderColor: "#000",
    backgroundColor: "#EE5B51",
    alignItems: "center",
    justifyContent: "center",
  },
  modalTitle: {
    color: "#FFF",
    fontSize: 23,
    fontWeight: "900",
  },
  modalBody: {
    padding: 14,
  },
  modalText: {
    color: "#272727",
    fontSize: 16,
    lineHeight: 28,
  },
  modalTextBold: {
    fontWeight: "900",
    textDecorationLine: "underline",
  },
  modalFileBox: {
    marginTop: 12,
    borderWidth: 2,
    borderColor: "#333",
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: "#F7F7F7",
  },
  modalFileText: {
    color: "#333",
    fontSize: 14,
    fontWeight: "700",
  },
  modalButton: {
    marginTop: 10,
    height: 46,
    borderWidth: 3,
    borderColor: "#111",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F0F0F0",
  },
  modalDeleteButton: {
    backgroundColor: "#243E4F",
  },
  modalDeleteText: {
    color: "#F3F3F3",
    fontWeight: "900",
    fontSize: 24 / 2,
    letterSpacing: 1.2,
  },
  modalCancelText: {
    color: "#222",
    fontWeight: "900",
    fontSize: 26 / 2,
    letterSpacing: 1.2,
  },
  emptyWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#D3D3D3",
    padding: 20,
  },
  emptyText: {
    color: "#111",
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 14,
  },
  backButton: {
    borderWidth: 2,
    borderColor: "#111",
    backgroundColor: "#FF7B46",
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backButtonText: { color: "#111", fontWeight: "900" },
});

