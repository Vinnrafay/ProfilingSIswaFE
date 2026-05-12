import { useLocalSearchParams, useRouter } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import { ArrowLeft, Save } from "lucide-react-native";
import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_GRADES,
  fetchPortfolioById,
  updatePortfolio,
} from "../../../lib/portfolio-api";

export default function EditPortfolioScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<(typeof PORTFOLIO_CATEGORIES)[number]>(
    "Web Development",
  );
  const [grade, setGrade] = useState<(typeof PORTFOLIO_GRADES)[number]>("A");
  const [description, setDescription] = useState("");
  const [tools, setTools] = useState("");
  const [technologies, setTechnologies] = useState("");
  const [projectType, setProjectType] = useState("");
  const [githubLink, setGithubLink] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [thumbnailName, setThumbnailName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      if (!id) return;
      try {
        setLoading(true);
        setNotFound(false);
        const data = await fetchPortfolioById(id);
        setTitle(data.title);
        setCategory(data.category);
        setGrade(data.grade);
        setDescription(data.description);
        setTools(data.toolsText);
        setTechnologies(data.technologies);
        setProjectType(data.projectType);
        setGithubLink(data.githubLink);
        setThumbnail(data.thumbnail);
        setThumbnailName("thumbnail-terpasang");
      } catch (error) {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

  const canSubmit = useMemo(
    () =>
      title.trim().length > 2 &&
      description.trim().length > 10 &&
      projectType.trim().length > 1 &&
      tools.trim().length > 1 &&
      technologies.trim().length > 1,
    [title, description, projectType, tools, technologies],
  );

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Izin ditolak", "Aktifkan izin galeri untuk memilih thumbnail.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 0.75,
      base64: true,
    });

    if (result.canceled || !result.assets?.length) {
      return;
    }

    const asset = result.assets[0];
    if (asset.base64) {
      const mime = asset.mimeType || "image/jpeg";
      setThumbnail(`data:${mime};base64,${asset.base64}`);
      setThumbnailName(asset.fileName || "thumbnail.jpg");
      return;
    }

    if (asset.uri) {
      setThumbnail(asset.uri);
      setThumbnailName(asset.fileName || "thumbnail.jpg");
    }
  };

  if (loading) {
    return (
      <View style={styles.emptyWrap}>
        <ActivityIndicator size="large" color="#FF7B46" />
      </View>
    );
  }

  if (notFound || !id) {
    return (
      <View style={styles.emptyWrap}>
        <Text style={styles.emptyText}>Data project tidak ditemukan.</Text>
        <Pressable style={styles.backButton} onPress={() => router.replace("/(tabs)/portfolio")}>
          <Text style={styles.backButtonText}>Kembali ke Portfolio</Text>
        </Pressable>
      </View>
    );
  }

  const handleSubmit = async () => {
    if (!canSubmit) {
      Alert.alert("Data belum lengkap", "Isi judul, kategori, dan deskripsi dengan benar.");
      return;
    }

    try {
      setIsSubmitting(true);
      await updatePortfolio(id, {
        title,
        description,
        category,
        grade,
        projectType,
        toolsText: tools,
        technologies,
        githubLink,
        thumbnail,
      });

      router.replace(`/portfolio/${id}` as never);
    } catch (error: any) {
      const message =
        error?.response?.data?.message || "Gagal update portofolio di server.";
      Alert.alert("Gagal update", String(message));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()}>
          <ArrowLeft color="#111" size={24} strokeWidth={2.7} />
        </Pressable>
        <Text style={styles.topBarTitle}>UPDATE PORTOFOLIO</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.label}>JUDUL PROYEK</Text>
        <TextInput value={title} onChangeText={setTitle} style={styles.input} />

        <Text style={styles.label}>KATEGORI</Text>
        <View style={styles.pillWrap}>
          {PORTFOLIO_CATEGORIES.map((item) => (
            <Pressable
              key={item}
              style={[styles.pill, category === item && styles.pillActive]}
              onPress={() => setCategory(item)}>
              <Text style={[styles.pillText, category === item && styles.pillTextActive]}>
                {item}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.label}>NILAI</Text>
        <View style={styles.pillWrap}>
          {PORTFOLIO_GRADES.map((item) => (
            <Pressable
              key={item}
              style={[styles.pill, grade === item && styles.pillActive]}
              onPress={() => setGrade(item)}>
              <Text style={[styles.pillText, grade === item && styles.pillTextActive]}>{item}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.label}>JENIS PORTOFOLIO</Text>
        <TextInput value={projectType} onChangeText={setProjectType} style={styles.input} />

        <Text style={styles.label}>DESKRIPSI</Text>
        <TextInput
          value={description}
          onChangeText={setDescription}
          style={[styles.input, styles.textarea]}
          multiline
          textAlignVertical="top"
        />

        <Text style={styles.label}>TOOLS</Text>
        <TextInput value={tools} onChangeText={setTools} style={styles.input} />

        <Text style={styles.label}>TEKNOLOGI</Text>
        <TextInput value={technologies} onChangeText={setTechnologies} style={styles.input} />

        <Text style={styles.label}>LINK GITHUB</Text>
        <TextInput value={githubLink} onChangeText={setGithubLink} style={styles.input} />

        <Text style={styles.label}>THUMBNAIL</Text>
        <Pressable style={styles.pickButton} onPress={pickImage}>
          <Text style={styles.pickButtonText}>GANTI FOTO DARI GALERI</Text>
        </Pressable>
        {thumbnailName ? <Text style={styles.fileNameText}>{thumbnailName}</Text> : null}
        {thumbnail ? (
          <Image
            source={{ uri: thumbnail }}
            style={styles.previewImage}
            resizeMode="cover"
          />
        ) : null}

        <Pressable style={styles.cancelButton} onPress={() => router.back()}>
          <Text style={styles.cancelButtonText}>BATAL</Text>
        </Pressable>

        <Pressable
          style={[
            styles.submitButton,
            (!canSubmit || isSubmitting) && styles.submitButtonDisabled,
          ]}
          onPress={handleSubmit}>
          <Save color="#111" size={16} strokeWidth={2.5} />
          <Text style={styles.submitButtonText}>
            {isSubmitting ? "MENGUPDATE..." : "UPDATE PORTOFOLIO"}
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#E0E0E0" },
  topBar: {
    height: 64,
    borderBottomWidth: 3,
    borderBottomColor: "#111",
    backgroundColor: "#F0F0F0",
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  topBarTitle: {
    color: "#111",
    fontWeight: "900",
    fontSize: 16,
    letterSpacing: 1,
  },
  content: { padding: 14, paddingBottom: 28 },
  label: {
    marginTop: 10,
    marginBottom: 6,
    color: "#111",
    fontWeight: "900",
    fontSize: 14,
    letterSpacing: 0.8,
  },
  input: {
    borderWidth: 3,
    borderColor: "#111",
    backgroundColor: "#F2F2F2",
    height: 48,
    paddingHorizontal: 12,
    color: "#111",
    fontWeight: "600",
  },
  pillWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  pill: {
    borderWidth: 2,
    borderColor: "#111",
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: "#F2F2F2",
  },
  pillActive: {
    backgroundColor: "#FF7B46",
  },
  pillText: {
    color: "#111",
    fontWeight: "800",
    fontSize: 12,
  },
  pillTextActive: {
    color: "#111",
  },
  textarea: {
    minHeight: 130,
    paddingTop: 10,
    height: 130,
  },
  submitButton: {
    marginTop: 10,
    height: 52,
    borderWidth: 3,
    borderColor: "#111",
    backgroundColor: "#FF7B46",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  submitButtonDisabled: {
    backgroundColor: "#DDA08A",
  },
  pickButton: {
    height: 48,
    borderWidth: 3,
    borderColor: "#111",
    borderStyle: "dashed",
    backgroundColor: "#F4F4F4",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
  },
  pickButtonText: {
    color: "#111",
    fontWeight: "900",
    fontSize: 13,
    letterSpacing: 1.1,
  },
  fileNameText: {
    marginTop: 8,
    color: "#3E4750",
    fontWeight: "700",
    fontSize: 12,
  },
  previewImage: {
    marginTop: 10,
    width: "100%",
    height: 180,
    borderWidth: 3,
    borderColor: "#111",
    backgroundColor: "#C8C8C8",
  },
  cancelButton: {
    marginTop: 18,
    height: 50,
    borderWidth: 3,
    borderColor: "#111",
    backgroundColor: "#EFEFEF",
    alignItems: "center",
    justifyContent: "center",
  },
  cancelButtonText: {
    color: "#222",
    fontWeight: "900",
    fontSize: 28 / 2,
    letterSpacing: 1.2,
  },
  submitButtonText: {
    color: "#111",
    fontWeight: "900",
    fontSize: 14,
    letterSpacing: 1.3,
  },
  emptyWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#D3D3D3",
    padding: 20,
  },
  emptyText: { color: "#111", fontSize: 18, fontWeight: "900", marginBottom: 14 },
  backButton: {
    borderWidth: 2,
    borderColor: "#111",
    backgroundColor: "#FF7B46",
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  backButtonText: { color: "#111", fontWeight: "900" },
});
