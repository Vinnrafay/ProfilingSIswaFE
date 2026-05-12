import { DrawerActions, useFocusEffect } from "@react-navigation/native";
import { useNavigation, useRouter } from "expo-router";
import { Eye, Menu, Plus } from "lucide-react-native";
import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import {
  fetchPortfolios,
  type PortfolioViewItem,
} from "../../lib/portfolio-api";

export default function PortfolioScreen() {
  const navigation = useNavigation();
  const router = useRouter();
  const [portfolios, setPortfolios] = useState<PortfolioViewItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const loadPortfolios = useCallback(async () => {
    try {
      setLoading(true);
      setErrorMessage("");
      const data = await fetchPortfolios();
      setPortfolios(data);
    } catch (error: any) {
      const message =
        error?.response?.data?.message ||
        "Gagal mengambil data portofolio. Cek token login / backend.";
      setErrorMessage(String(message));
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadPortfolios();
    }, [loadPortfolios]),
  );

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Pressable
          onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
          <Menu color="#FF7B46" size={22} strokeWidth={2.7} />
        </Pressable>
        <View style={styles.brandBox}>
          <Text style={styles.brandText}>PORTFOLIO_SYSTEM</Text>
        </View>
        <View style={styles.avatarMini} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.titleRow}>
          <Text style={styles.pageTitle}>PORTFOLIO</Text>
        </View>
        {loading ? (
          <View style={styles.centerBox}>
            <ActivityIndicator size="large" color="#FF7B46" />
          </View>
        ) : null}
        {!loading && errorMessage ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{errorMessage}</Text>
            <Pressable style={styles.retryButton} onPress={loadPortfolios}>
              <Text style={styles.retryText}>COBA LAGI</Text>
            </Pressable>
          </View>
        ) : null}
        {!loading && !errorMessage && portfolios.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>Belum ada portofolio.</Text>
          </View>
        ) : null}
        {portfolios.map((item) => (
          <View key={item.id} style={styles.cardOuter}>
            <View style={styles.card}>
              <Image
                source={{ uri: item.thumbnail }}
                style={styles.cardImage}
              />
              <View style={styles.gradeTag}>
                <Text style={styles.gradeTagText}>{item.grade} GRADED</Text>
              </View>
              <Text style={styles.cardTitle}>{item.title.toUpperCase()}</Text>
              <View style={styles.metaRow}>
                <Text style={styles.dateText}>{item.createdDate}</Text>
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryBadgeText}>
                    {item.category.toUpperCase()}
                  </Text>
                </View>
              </View>
              <Pressable
                style={styles.viewButton}
                onPress={() => router.push(`/portfolio/${item.id}` as never)}>
                <Eye color="#333" size={16} strokeWidth={2.2} />
                <Text style={styles.viewButtonText}>VIEW PROJECT</Text>
              </Pressable>
            </View>
          </View>
        ))}
      </ScrollView>

      <Pressable
        style={styles.fab}
        onPress={() => router.push("/portfolio/create" as never)}>
        <Plus color="#000" size={34} strokeWidth={3.1} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#DBDBDB",
  },
  topBar: {
    height: 75,
    borderBottomWidth: 3,
    borderBottomColor: "#000",
    backgroundColor: "#F0F0F0",
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brandBox: {
    borderWidth: 3,
    borderColor: "#000",
    backgroundColor: "#FF7B46",
    paddingVertical: 7,
    paddingHorizontal: 10,
  },
  brandText: {
    fontSize: 29 / 2,
    fontWeight: "900",
    color: "#111",
    letterSpacing: 1,
  },
  avatarMini: {
    width: 36,
    height: 36,
    borderWidth: 3,
    borderColor: "#000",
    backgroundColor: "#67A8A5",
  },
  content: {
    padding: 14,
    paddingBottom: 140,
  },
  centerBox: {
    paddingVertical: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  errorBox: {
    borderWidth: 3,
    borderColor: "#111",
    backgroundColor: "#F1D9D2",
    padding: 12,
    marginBottom: 12,
  },
  errorText: {
    color: "#531A0D",
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 22,
  },
  retryButton: {
    marginTop: 10,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#111",
    backgroundColor: "#FF7B46",
  },
  retryText: {
    color: "#111",
    fontWeight: "900",
    letterSpacing: 1,
  },
  emptyBox: {
    borderWidth: 3,
    borderColor: "#111",
    backgroundColor: "#F0F0F0",
    padding: 12,
    marginBottom: 12,
  },
  emptyText: {
    color: "#111",
    fontWeight: "800",
    fontSize: 14,
  },
  titleRow: {
    borderBottomWidth: 3,
    borderBottomColor: "#111",
    marginBottom: 14,
    paddingBottom: 8,
  },
  pageTitle: {
    fontSize: 62 / 2,
    fontWeight: "900",
    color: "#18191F",
    letterSpacing: 0.3,
  },
  cardOuter: {
    borderWidth: 3,
    borderColor: "#111",
    backgroundColor: "#EAEAEA",
    marginBottom: 14,
    padding: 8,
  },
  card: {
    position: "relative",
  },
  cardImage: {
    width: "100%",
    height: 210,
    borderWidth: 2,
    borderColor: "#111",
    backgroundColor: "#C5C5C5",
  },
  gradeTag: {
    position: "absolute",
    right: 8,
    top: 8,
    backgroundColor: "#FF7B46",
    borderWidth: 2,
    borderColor: "#111",
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  gradeTagText: {
    color: "#111",
    fontWeight: "900",
    fontSize: 19 / 2,
  },
  cardTitle: {
    marginTop: 10,
    color: "#18191F",
    fontSize: 50 / 2,
    fontWeight: "900",
    lineHeight: 27,
  },
  metaRow: {
    marginTop: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dateText: {
    fontSize: 32 / 2,
    fontWeight: "900",
    color: "#555A60",
    letterSpacing: 1.2,
  },
  categoryBadge: {
    backgroundColor: "#1E3B4F",
    borderWidth: 2,
    borderColor: "#111",
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  categoryBadgeText: {
    color: "#D7EAF6",
    fontWeight: "900",
    fontSize: 16 / 2,
    letterSpacing: 1.2,
  },
  viewButton: {
    marginTop: 12,
    borderWidth: 3,
    borderColor: "#111",
    height: 46,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
    backgroundColor: "#F3F3F3",
  },
  viewButtonText: {
    color: "#222",
    fontSize: 24 / 2,
    fontWeight: "900",
    letterSpacing: 1.4,
  },
  fab: {
    position: "absolute",
    right: 16,
    bottom: 40,
    width: 56,
    height: 56,
    borderWidth: 3,
    borderColor: "#111",
    backgroundColor: "#FF7B46",
    alignItems: "center",
    justifyContent: "center",
  },
});
