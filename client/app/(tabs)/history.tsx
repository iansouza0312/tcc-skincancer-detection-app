import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Alert,
} from "react-native";
import { router } from "expo-router";
import axios from "axios";
import {
  Calendar,
  MapPin,
  TriangleAlert as AlertTriangle,
  CircleCheck as CheckCircle,
  ChevronRight,
  Clock,
} from "lucide-react-native";

interface Prediction {
  overview: string;
  top1: { classe: string; confiança: number };
}

interface Report {
  key: string;
  pdf_url: string | null;
  input_image_url: string | null;
  last_modified: string; // ISO string
  predictions?: Prediction[]; // We'll extract from S3 metadata or keep empty
}

interface HistoryItem {
  id: string;
  date: string; // ISO
  time: string;
  location: string;
  result: "normal" | "atenção" | "urgente";
  confidence: number;
  imageUrl: string;
  description: string;
  pdfUrl: string;
}

const BASE_URL = "your_host_adress"; //use in presentation

export default function History() {
  const [reports, setReports] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await axios.get<Report[]>(`${BASE_URL}/reports/`);
      const data = response.data;

      const historyItems: HistoryItem[] = data
        .filter((r) => r.input_image_url && r.pdf_url)
        .map((report) => {
          const date = new Date(report.last_modified);
          const dateStr = date.toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "long",
            year: "numeric",
          });
          const timeStr = date.toLocaleTimeString("pt-BR", {
            hour: "2-digit",
            minute: "2-digit",
          });

          // Mock prediction (you can enhance later)
          const mockPred = {
            top1: { classe: "benign", confiança: 92.5 },
            overview: "Lesão benigna detectada.",
          };

          const result =
            mockPred.top1.classe === "benign"
              ? "normal"
              : mockPred.top1.confiança > 80
                ? "urgente"
                : "atenção";

          const fullDate = date.toLocaleDateString("pt-BR", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          });

          return {
            id: report.key,
            date: report.last_modified,
            time: timeStr,
            location: "Área analisada",
            result,
            confidence: Math.round(mockPred.top1.confiança),
            imageUrl: report.input_image_url!,
            description: `Análise gerada em ${fullDate} utilizando aplicação protótipo.`,
            pdfUrl: report.pdf_url!,
          };
        });

      setReports(historyItems);
    } catch (error: any) {
      console.error("Failed to fetch reports:", error);
      Alert.alert("Erro", "Não foi possível carregar o histórico.");
    } finally {
      setLoading(false);
    }
  };

  const getResultIcon = (result: string) => {
    switch (result) {
      case "normal":
        return <CheckCircle size={20} color="#16a34a" />;
      case "atenção":
        return <AlertTriangle size={20} color="#ea580c" />;
      case "urgente":
        return <AlertTriangle size={20} color="#dc2626" />;
      default:
        return <AlertTriangle size={20} color="#64748b" />;
    }
  };

  const getResultColor = (result: string) => {
    switch (result) {
      case "normal":
        return "#dcfce7";
      case "atenção":
        return "#fed7aa";
      case "urgente":
        return "#fecaca";
      default:
        return "#f1f5f9";
    }
  };

  const getResultText = (result: string) => {
    switch (result) {
      case "normal":
        return "Normal";
      case "atenção":
        return "Requer atenção";
      case "urgente":
        return "Urgente";
      default:
        return "Indefinido";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const groupByMonth = (items: HistoryItem[]) => {
    const groups: { [key: string]: HistoryItem[] } = {};

    items.forEach((item) => {
      const date = new Date(item.date);
      const monthKey = date.toLocaleDateString("pt-BR", {
        month: "long",
        year: "numeric",
      });

      if (!groups[monthKey]) {
        groups[monthKey] = [];
      }
      groups[monthKey].push(item);
    });

    return groups;
  };

  const groupedHistory = groupByMonth(reports);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2563eb" />
          <Text style={styles.loadingText}>Carregando histórico...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Histórico de Análises</Text>
          <Text style={styles.subtitle}>
            Acompanhe todas as suas análises anteriores
          </Text>
        </View>

        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{reports.length}</Text>
            <Text style={styles.statLabel}>Total de análises</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: "#16a34a" }]}>
              {reports.filter((item) => item.result === "normal").length}
            </Text>
            <Text style={styles.statLabel}>Resultados normais</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: "#ea580c" }]}>
              {reports.filter((item) => item.result === "atenção").length}
            </Text>
            <Text style={styles.statLabel}>Requer atenção</Text>
          </View>
        </View>

        {Object.entries(groupedHistory).map(([month, items]) => (
          <View key={month} style={styles.monthSection}>
            <View style={styles.monthHeader}>
              <Calendar size={16} color="#64748b" />
              <Text style={styles.monthTitle}>{month}</Text>
            </View>

            {items.map((item, index) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.historyCard,
                  index === items.length - 1 && styles.lastCard,
                ]}
                onPress={() =>
                  router.push({
                    pathname: "/report-details",
                    params: {
                      reportId: item.id,
                      pdfUrl: item.pdfUrl,
                      imageUrl: item.imageUrl,
                      confidence: item.confidence,
                      result: item.result,
                      date: item.date,
                      description: item.description,
                    },
                  })
                }
              >
                <View style={styles.timelineIndicator}>
                  <View
                    style={[
                      styles.timelineDot,
                      { backgroundColor: getResultColor(item.result) },
                    ]}
                  >
                    {getResultIcon(item.result)}
                  </View>
                  {index !== items.length - 1 && (
                    <View style={styles.timelineLine} />
                  )}
                </View>

                <View style={styles.cardContent}>
                  <View style={styles.cardHeader}>
                    <View style={styles.cardInfo}>
                      <Text style={styles.cardDate}>
                        {formatDate(item.date)} • {item.time}
                      </Text>
                      <View style={styles.locationContainer}>
                        <MapPin size={14} color="#64748b" />
                        <Text style={styles.cardLocation}>{item.location}</Text>
                      </View>
                    </View>
                    <ChevronRight size={20} color="#64748b" />
                  </View>

                  <View style={styles.cardBody}>
                    <Image
                      source={{ uri: item.imageUrl }}
                      style={styles.cardImage}
                      resizeMode="cover"
                    />
                    <View style={styles.cardDetails}>
                      <View
                        style={[
                          styles.resultBadge,
                          { backgroundColor: getResultColor(item.result) },
                        ]}
                      >
                        <Text
                          style={[
                            styles.resultText,
                            {
                              color:
                                item.result === "urgente"
                                  ? "#dc2626"
                                  : item.result === "atenção"
                                    ? "#ea580c"
                                    : "#16a34a",
                            },
                          ]}
                        >
                          {getResultText(item.result)}
                        </Text>
                      </View>
                      <Text style={styles.confidenceText}>
                        Confiança: {item.confidence}%
                      </Text>
                      <Text style={styles.cardDescription} numberOfLines={2}>
                        {item.description}
                      </Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ))}

        {reports.length === 0 && (
          <View style={styles.emptyState}>
            <Clock size={48} color="#94a3b8" />
            <Text style={styles.emptyTitle}>Nenhuma análise encontrada</Text>
            <Text style={styles.emptyDescription}>
              Suas análises aparecerão aqui após você fazer o upload de imagens
            </Text>
            <TouchableOpacity
              style={styles.emptyButton}
              onPress={() => router.push("/(tabs)/upload")}
            >
              <Text style={styles.emptyButtonText}>Fazer primeira análise</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// === STYLES (unchanged) ===
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8fafc" },
  scrollContent: { padding: 20, paddingTop: 60 },
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { marginTop: 12, fontSize: 16, color: "#64748b" },
  header: { marginBottom: 24 },
  title: {
    fontSize: 28,
    fontFamily: "Inter-SemiBold",
    color: "#1e293b",
    marginBottom: 4,
  },
  subtitle: { fontSize: 16, fontFamily: "Inter-Regular", color: "#64748b" },
  statsCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 32,
    flexDirection: "row",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statItem: { flex: 1, alignItems: "center" },
  statNumber: {
    fontSize: 24,
    fontFamily: "Inter-SemiBold",
    color: "#1e293b",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: "Inter-Regular",
    color: "#64748b",
    textAlign: "center",
  },
  statDivider: { width: 1, backgroundColor: "#e2e8f0", marginHorizontal: 16 },
  monthSection: { marginBottom: 32 },
  monthHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    paddingLeft: 4,
  },
  monthTitle: {
    fontSize: 16,
    fontFamily: "Inter-SemiBold",
    color: "#1e293b",
    marginLeft: 8,
    textTransform: "capitalize",
  },
  historyCard: { flexDirection: "row", marginBottom: 16 },
  lastCard: { marginBottom: 0 },
  timelineIndicator: { alignItems: "center", marginRight: 16 },
  timelineDot: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#ffffff",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: "#e2e8f0",
    marginTop: 8,
    minHeight: 60,
  },
  cardContent: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  cardInfo: { flex: 1 },
  cardDate: {
    fontSize: 14,
    fontFamily: "Inter-Medium",
    color: "#1e293b",
    marginBottom: 4,
  },
  locationContainer: { flexDirection: "row", alignItems: "center" },
  cardLocation: {
    fontSize: 12,
    fontFamily: "Inter-Regular",
    color: "#64748b",
    marginLeft: 4,
  },
  cardBody: { flexDirection: "row" },
  cardImage: { width: 60, height: 60, borderRadius: 8, marginRight: 12 },
  cardDetails: { flex: 1 },
  resultBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 6,
  },
  resultText: { fontSize: 12, fontFamily: "Inter-Medium" },
  confidenceText: {
    fontSize: 12,
    fontFamily: "Inter-Regular",
    color: "#64748b",
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 12,
    fontFamily: "Inter-Regular",
    color: "#64748b",
    lineHeight: 16,
  },
  emptyState: { alignItems: "center", paddingVertical: 60 },
  emptyTitle: {
    fontSize: 18,
    fontFamily: "Inter-SemiBold",
    color: "#1e293b",
    marginTop: 16,
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 14,
    fontFamily: "Inter-Regular",
    color: "#64748b",
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 20,
  },
  emptyButton: {
    backgroundColor: "#2563eb",
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  emptyButtonText: {
    fontSize: 14,
    fontFamily: "Inter-SemiBold",
    color: "#ffffff",
  },
});
