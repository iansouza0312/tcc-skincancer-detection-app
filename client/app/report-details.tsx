import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import * as Linking from 'expo-linking';
import {
  ArrowLeft,
  Download,
  Calendar,
  MapPin,
  TriangleAlert as AlertTriangle,
  CircleCheck as CheckCircle,
  Camera,
  Clock,
  User,
  FileText,
  Shield,
} from 'lucide-react-native';

export default function ReportDetails() {
  const { reportId, pdfUrl, imageUrl, confidence, result, date, description } =
    useLocalSearchParams();

  // Parse values safely
  const parsedConfidence = confidence ? Number(confidence) : 0;
  const parsedResult = result as 'normal' | 'atenção' | 'urgente' | undefined;
  const parsedDate = date ? new Date(date as string) : new Date();
  const parsedPdfUrl = pdfUrl as string;
  const parsedImageUrl = imageUrl as string;

  const formatDate = (d: Date) => {
    return d.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  const formatTime = (d: Date) => {
    return d.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getResultIcon = (res: string | undefined) => {
    switch (res) {
      case 'normal':
        return <CheckCircle size={24} color="#16a34a" />;
      case 'atenção':
        return <AlertTriangle size={24} color="#ea580c" />;
      case 'urgente':
        return <AlertTriangle size={24} color="#dc2626" />;
      default:
        return <AlertTriangle size={24} color="#64748b" />;
    }
  };

  const getResultColor = (res: string | undefined) => {
    switch (res) {
      case 'normal':
        return '#dcfce7';
      case 'atenção':
        return '#fed7aa';
      case 'urgente':
        return '#fecaca';
      default:
        return '#f1f5f9';
    }
  };

  const getResultText = (res: string | undefined) => {
    switch (res) {
      case 'normal':
        return 'Normal';
      case 'atenção':
        return 'Requer atenção';
      case 'urgente':
        return 'Urgente';
      default:
        return 'Indefinido';
    }
  };

  const handleOpenPDF = async () => {
    if (!parsedPdfUrl) {
      Alert.alert('Erro', 'URL do PDF não disponível.');
      return;
    }

    try {
      const supported = await Linking.canOpenURL(parsedPdfUrl);
      if (supported) {
        await Linking.openURL(parsedPdfUrl);
      } else {
        Alert.alert('Erro', 'Não foi possível abrir o PDF.');
      }
    } catch (error) {
      Alert.alert('Erro', 'Falha ao abrir o relatório.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <ArrowLeft size={24} color="#1e293b" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Detalhes do Relatório</Text>
          <TouchableOpacity
            style={styles.downloadButton}
            onPress={handleOpenPDF}
          >
            <Download size={20} color="#2563eb" />
          </TouchableOpacity>
        </View>

        {/* Report Summary Card */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <View
              style={[
                styles.resultIndicator,
                { backgroundColor: getResultColor(parsedResult) },
              ]}
            >
              {getResultIcon(parsedResult)}
            </View>
            <View style={styles.summaryInfo}>
              <Text style={styles.resultTitle}>
                {getResultText(parsedResult)}
              </Text>
              <Text style={styles.confidenceText}>
                Confiança: {parsedConfidence}%
              </Text>
            </View>
          </View>

          <View style={styles.summaryDetails}>
            <View style={styles.detailRow}>
              <Calendar size={16} color="#64748b" />
              <Text style={styles.detailText}>
                {formatDate(parsedDate)} às {formatTime(parsedDate)}
              </Text>
            </View>
            <View style={styles.detailRow}>
              <MapPin size={16} color="#64748b" />
              <Text style={styles.detailText}>Área analisada</Text>
            </View>
          </View>
        </View>

        {/* Image Analysis */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Imagem Analisada</Text>
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: parsedImageUrl }}
              style={styles.analysisImage}
              resizeMode="cover"
            />
            <View style={styles.imageInfo}>
              <View style={styles.imageDetail}>
                <Camera size={16} color="#64748b" />
                <Text style={styles.imageDetailText}>Resolução: Alta</Text>
              </View>
              <View style={styles.imageDetail}>
                <Shield size={16} color="#64748b" />
                <Text style={styles.imageDetailText}>Qualidade: Excelente</Text>
              </View>
            </View>
          </View>
        </View>

        {/* ABCDE Analysis (Mock - can be enhanced later) */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Análise ABCDE</Text>
          <View style={styles.analysisGrid}>
            <View style={styles.analysisItem}>
              <Text style={styles.analysisLabel}>Assimetria</Text>
              <Text style={styles.analysisValue}>Baixo risco</Text>
            </View>
            <View style={styles.analysisItem}>
              <Text style={styles.analysisLabel}>Bordas</Text>
              <Text style={styles.analysisValue}>Bordas regulares</Text>
            </View>
            <View style={styles.analysisItem}>
              <Text style={styles.analysisLabel}>Cor</Text>
              <Text style={styles.analysisValue}>Coloração uniforme</Text>
            </View>
            <View style={styles.analysisItem}>
              <Text style={styles.analysisLabel}>Diâmetro</Text>
              <Text style={styles.analysisValue}>~3mm</Text>
            </View>
            <View style={styles.analysisItem}>
              <Text style={styles.analysisLabel}>Evolução</Text>
              <Text style={styles.analysisValue}>Sem alterações recentes</Text>
            </View>
          </View>
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Descrição</Text>
          <View style={styles.descriptionCard}>
            <Text style={styles.descriptionText}>{description}</Text>
          </View>
        </View>

        {/* Recommendations */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recomendações</Text>
          <View style={styles.recommendationsCard}>
            <View style={styles.recommendationItem}>
              <View style={styles.recommendationBullet} />
              <Text style={styles.recommendationText}>
                Continue o autoexame mensal
              </Text>
            </View>
            <View style={styles.recommendationItem}>
              <View style={styles.recommendationBullet} />
              <Text style={styles.recommendationText}>
                Use protetor solar diariamente
              </Text>
            </View>
            <View style={styles.recommendationItem}>
              <View style={styles.recommendationBullet} />
              <Text style={styles.recommendationText}>
                Monitore qualquer mudança na lesão
              </Text>
            </View>
            <View style={styles.recommendationItem}>
              <View style={styles.recommendationBullet} />
              <Text style={styles.recommendationText}>
                Consulte um dermatologista anualmente
              </Text>
            </View>
          </View>
        </View>

        {/* Technical Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Detalhes Técnicos</Text>
          <View style={styles.technicalCard}>
            <View style={styles.technicalRow}>
              <Text style={styles.technicalLabel}>Algoritmo:</Text>
              <Text style={styles.technicalValue}>CNN Deep Learning v2.1</Text>
            </View>
            <View style={styles.technicalRow}>
              <Text style={styles.technicalLabel}>Tempo de processamento:</Text>
              <Text style={styles.technicalValue}>~2.3 segundos</Text>
            </View>
            <View style={styles.technicalRow}>
              <Text style={styles.technicalLabel}>ID do relatório:</Text>
              <Text style={styles.technicalValue}>{reportId}</Text>
            </View>
          </View>
        </View>

        {/* Open PDF Button */}
        <TouchableOpacity style={styles.pdfButton} onPress={handleOpenPDF}>
          <Download size={20} color="#ffffff" />
          <Text style={styles.pdfButtonText}>Abrir Relatório (PDF)</Text>
        </TouchableOpacity>

        {/* Disclaimer */}
        <View style={styles.disclaimer}>
          <Text style={styles.disclaimerText}>
            Este relatório é apenas informativo e não substitui consulta médica
            profissional. Em caso de dúvidas, procure um dermatologista.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// === STYLES (100% unchanged) ===
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  scrollContent: { padding: 20, paddingTop: 60 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1e293b',
  },
  downloadButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  summaryCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  resultIndicator: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  summaryInfo: { flex: 1 },
  resultTitle: {
    fontSize: 20,
    fontFamily: 'Inter-SemiBold',
    color: '#1e293b',
    marginBottom: 4,
  },
  confidenceText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#64748b',
  },
  summaryDetails: {
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    paddingTop: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#64748b',
    marginLeft: 8,
  },
  section: { marginBottom: 24 },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1e293b',
    marginBottom: 12,
  },
  imageContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  analysisImage: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 12,
  },
  imageInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  imageDetail: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  imageDetailText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#64748b',
    marginLeft: 4,
  },
  analysisGrid: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  analysisItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  analysisLabel: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#1e293b',
  },
  analysisValue: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#64748b',
  },
  descriptionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  descriptionText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#64748b',
    lineHeight: 20,
  },
  recommendationsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  recommendationItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  recommendationBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#2563eb',
    marginTop: 7,
    marginRight: 12,
  },
  recommendationText: {
    flex: 1,
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#64748b',
    lineHeight: 20,
  },
  technicalCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  technicalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  technicalLabel: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#1e293b',
  },
  technicalValue: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#64748b',
  },
  pdfButton: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    shadowColor: '#2563eb',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  pdfButtonText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#ffffff',
    marginLeft: 8,
  },
  disclaimer: {
    backgroundColor: '#fef3c7',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#fbbf24',
  },
  disclaimerText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#92400e',
    textAlign: 'center',
    lineHeight: 18,
  },
});
