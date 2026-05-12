import axiosClient from "../api/axiosClient";

export const PORTFOLIO_CATEGORIES = [
  "Web Development",
  "Mobile App",
  "Data Science",
  "Machine Learning",
  "Game Development",
  "Lainnya",
] as const;

export const PORTFOLIO_GRADES = ["A", "B", "C", "D"] as const;

type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];
type PortfolioGrade = (typeof PORTFOLIO_GRADES)[number];

export type PortfolioApiItem = {
  id: number;
  user_id: number;
  judul: string;
  deskripsi: string;
  link_github: string | null;
  thumbnail: string | null;
  kategori: PortfolioCategory;
  nilai: PortfolioGrade;
  jenis_porto: string;
  tools: string;
  teknologi: string;
  created_at?: string;
  updated_at?: string;
};

export type PortfolioViewItem = {
  id: string;
  title: string;
  description: string;
  githubLink: string;
  thumbnail: string;
  category: PortfolioCategory;
  grade: PortfolioGrade;
  projectType: string;
  toolsText: string;
  technologies: string;
  createdDate: string;
};

export type PortfolioPayload = {
  title: string;
  description: string;
  githubLink?: string;
  thumbnail?: string;
  category: PortfolioCategory;
  grade: PortfolioGrade;
  projectType: string;
  toolsText: string;
  technologies: string;
};

function dateLabel(iso?: string) {
  if (!iso) return "-";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "-";
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yy = String(date.getFullYear()).slice(-2);
  return `${dd}.${mm}.${yy}`;
}

function normalize(item: PortfolioApiItem): PortfolioViewItem {
  return {
    id: String(item.id),
    title: item.judul,
    description: item.deskripsi,
    githubLink: item.link_github ?? "",
    thumbnail:
      item.thumbnail?.trim() ||
      "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1200&q=80",
    category: item.kategori,
    grade: item.nilai,
    projectType: item.jenis_porto,
    toolsText: item.tools,
    technologies: item.teknologi,
    createdDate: dateLabel(item.created_at),
  };
}

function denormalize(payload: PortfolioPayload) {
  return {
    judul: payload.title.trim(),
    deskripsi: payload.description.trim(),
    link_github: payload.githubLink?.trim() || null,
    thumbnail: payload.thumbnail?.trim() || null,
    kategori: payload.category,
    nilai: payload.grade,
    jenis_porto: payload.projectType.trim(),
    tools: payload.toolsText.trim(),
    teknologi: payload.technologies.trim(),
  };
}

export async function fetchPortfolios() {
  const response = await axiosClient.get<PortfolioApiItem[]>("/portofolios");
  return response.data.map(normalize);
}

export async function fetchPortfolioById(id: string) {
  const response = await axiosClient.get<PortfolioApiItem>(`/portofolios/${id}`);
  return normalize(response.data);
}

export async function createPortfolio(payload: PortfolioPayload) {
  const response = await axiosClient.post<{ data: PortfolioApiItem }>(
    "/portofolios",
    denormalize(payload),
  );
  return normalize(response.data.data);
}

export async function updatePortfolio(id: string, payload: PortfolioPayload) {
  const response = await axiosClient.put<{ data: PortfolioApiItem }>(
    `/portofolios/${id}`,
    denormalize(payload),
  );
  return normalize(response.data.data);
}

export async function deletePortfolio(id: string) {
  await axiosClient.delete(`/portofolios/${id}`);
}
