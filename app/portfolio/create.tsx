import { useRouter } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import { useFocusEffect } from "@react-navigation/native";
import { ArrowLeft, Save } from "lucide-react-native";
import React, { useCallback, useMemo, useState } from "react";
import {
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
  createPortfolio,
} from "../../lib/portfolio-api";

export default function CreatePortfolioScreen() {
  const router = useRouter();
  const resetForm = useCallback(() => {
    setTitle("");
    setCategory("Web Development");
    setDescription("");
    setTools("");
    setTechnologies("");
    setProjectType("Akademik");
    setGithubLink("");
    setThumbnail("");
    setThumbnailName("");
    setGrade("A");
    setIsSubmitting(false);
  }, []);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<(typeof PORTFOLIO_CATEGORIES)[number]>(
    "Web Development",
  );
  const [description, setDescription] = useState("");
  const [tools, setTools] = useState("");
  const [technologies, setTechnologies] = useState("");
  const [projectType, setProjectType] = useState("Akademik");
  const [githubLink, setGithubLink] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [thumbnailName, setThumbnailName] = useState("");
  const [grade, setGrade] = useState<(typeof PORTFOLIO_GRADES)[number]>("A");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useFocusEffect(
    useCallback(() => {
      resetForm();
    }, [resetForm]),
  );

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

  const handleSubmit = async () => {
    if (!canSubmit) {
      Alert.alert("Data belum lengkap", "Isi judul, kategori, dan deskripsi dengan benar.");
      return;
    }

    try {
      setIsSubmitting(true);
      const created = await createPortfolio({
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

      router.replace(`/portfolio/success?id=${created.id}` as never);
      resetForm();
    } catch (error: any) {
      const message =
        error?.response?.data?.message || "Gagal menyimpan portofolio ke server.";
      Alert.alert("Gagal simpan", String(message));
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
        <Text style={styles.topBarTitle}>TAMBAH PORTOFOLIO</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.label}>JUDUL PROYEK</Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          style={styles.input}
          placeholder="Masukkan judul proyek"
          placeholderTextColor="#6E7178"
        />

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
        <TextInput
          value={projectType}
          onChangeText={setProjectType}
          style={styles.input}
          placeholder="Contoh: Akademik / Magang / Pribadi"
          placeholderTextColor="#6E7178"
        />

        <Text style={styles.label}>DESKRIPSI</Text>
        <TextInput
          value={description}
          onChangeText={setDescription}
          style={[styles.input, styles.textarea]}
          placeholder="Jelaskan peran, proses, dan hasil proyek..."
          placeholderTextColor="#6E7178"
          multiline
          textAlignVertical="top"
        />

        <Text style={styles.label}>TOOLS</Text>
        <TextInput
          value={tools}
          onChangeText={setTools}
          style={styles.input}
          placeholder="Pisahkan dengan koma"
          placeholderTextColor="#6E7178"
        />

        <Text style={styles.label}>TEKNOLOGI</Text>
        <TextInput
          value={technologies}
          onChangeText={setTechnologies}
          style={styles.input}
          placeholder="Contoh: Laravel, React Native, MySQL"
          placeholderTextColor="#6E7178"
        />

        <Text style={styles.label}>LINK GITHUB (opsional)</Text>
        <TextInput
          value={githubLink}
          onChangeText={setGithubLink}
          style={styles.input}
          placeholder="https://github.com/..."
          placeholderTextColor="#6E7178"
        />

        <Text style={styles.label}>THUMBNAIL</Text>
        <Pressable style={styles.pickButton} onPress={pickImage}>
          <Text style={styles.pickButtonText}>PILIH FOTO DARI GALERI</Text>
        </Pressable>
        {thumbnailName ? <Text style={styles.fileNameText}>{thumbnailName}</Text> : null}
        {thumbnail ? (
          <Image
            source={{ uri: thumbnail }}
            style={styles.previewImage}
            resizeMode="cover"
          />
        ) : null}

        <Pressable
          style={[
            styles.submitButton,
            (!canSubmit || isSubmitting) && styles.submitButtonDisabled,
          ]}
          onPress={handleSubmit}>
          <Save color="#111" size={16} strokeWidth={2.5} />
          <Text style={styles.submitButtonText}>
            {isSubmitting ? "MENYIMPAN..." : "SIMPAN PORTOFOLIO"}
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
    marginTop: 18,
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
  submitButtonText: {
    color: "#111",
    fontWeight: "900",
    fontSize: 14,
    letterSpacing: 1.3,
  },
});
