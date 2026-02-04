import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { router } from 'expo-router';
import {
  ArrowLeft,
  Sun,
  Eye,
  Calendar,
  Shield,
  TriangleAlert as AlertTriangle,
  CircleCheck as CheckCircle,
  Clock,
  Users,
  Heart,
} from 'lucide-react-native';

export default function PreventionInfo() {
  const preventionTips = [
    {
      icon: <Sun size={24} color="#f59e0b" />,
      title: 'Proteção Solar',
      description:
        'Use protetor solar FPS 30+ diariamente, mesmo em dias nublados',
      details: [
        'Aplique 30 minutos antes da exposição',
        'Reaplique a cada 2 horas',
        'Use roupas com proteção UV',
        'Procure sombra entre 10h e 16h',
      ],
    },
    {
      icon: <Eye size={24} color="#2563eb" />,
      title: 'Autoexame',
      description: 'Examine sua pele mensalmente procurando por mudanças',
      details: [
        'Use um espelho de corpo inteiro',
        'Examine todas as áreas do corpo',
        'Procure por pintas novas ou alteradas',
        'Anote mudanças em um diário',
      ],
    },
    {
      icon: <Calendar size={24} color="#16a34a" />,
      title: 'Consultas Regulares',
      description: 'Visite um dermatologista pelo menos uma vez por ano',
      details: [
        'Exame profissional completo',
        'Mapeamento de pintas',
        'Orientações personalizadas',
        'Detecção precoce de problemas',
      ],
    },
    {
      icon: <Shield size={24} color="#7c3aed" />,
      title: 'Fatores de Risco',
      description: 'Conheça e monitore seus fatores de risco pessoais',
      details: [
        'Histórico familiar de câncer de pele',
        'Pele clara e sensível ao sol',
        'Muitas pintas ou sardas',
        'Histórico de queimaduras solares',
      ],
    },
  ];

  const abcdeRule = [
    {
      letter: 'A',
      title: 'Assimetria',
      description: 'Uma metade da pinta é diferente da outra',
      color: '#ef4444',
    },
    {
      letter: 'B',
      title: 'Bordas',
      description: 'Bordas irregulares, serrilhadas ou mal definidas',
      color: '#f97316',
    },
    {
      letter: 'C',
      title: 'Cor',
      description: 'Variação de cores na mesma lesão',
      color: '#eab308',
    },
    {
      letter: 'D',
      title: 'Diâmetro',
      description: 'Maior que 6mm (tamanho de uma borracha de lápis)',
      color: '#22c55e',
    },
    {
      letter: 'E',
      title: 'Evolução',
      description: 'Mudanças em tamanho, forma, cor ou sintomas',
      color: '#3b82f6',
    },
  ];

  const statistics = [
    {
      icon: <Users size={24} color="#2563eb" />,
      number: '185.000',
      label: 'Novos casos por ano no Brasil',
      color: '#dbeafe',
    },
    {
      icon: <Heart size={24} color="#16a34a" />,
      number: '90%',
      label: 'Taxa de cura quando detectado precocemente',
      color: '#dcfce7',
    },
    {
      icon: <AlertTriangle size={24} color="#ea580c" />,
      number: '8.450',
      label: 'Mortes por ano no Brasil',
      color: '#fed7aa',
    },
  ];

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
          <Text style={styles.headerTitle}>Prevenção do Câncer de Pele</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Image
            source={require('../assets/images/img_01.png')}
            style={styles.heroImage}
          />
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>A prevenção é o melhor remédio</Text>
            <Text style={styles.heroDescription}>
              O câncer de pele é o tipo mais comum de câncer no Brasil, mas
              também é um dos mais preveníveis. Saiba como se proteger e
              detectar precocemente.
            </Text>
          </View>
        </View>

        {/* Statistics */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Dados Importantes</Text>
          <View style={styles.statsContainer}>
            {statistics.map((stat, index) => (
              <View
                key={index}
                style={[styles.statCard, { backgroundColor: stat.color }]}
              >
                <View style={styles.statIcon}>{stat.icon}</View>
                <Text style={styles.statNumber}>{stat.number}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* ABCDE Rule */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Regra do ABCDE</Text>
          <Text style={styles.sectionDescription}>
            Use esta regra para identificar sinais suspeitos em pintas e
            manchas:
          </Text>
          <View style={styles.abcdeContainer}>
            {abcdeRule.map((rule, index) => (
              <View key={index} style={styles.abcdeCard}>
                <View
                  style={[styles.abcdeLetter, { backgroundColor: rule.color }]}
                >
                  <Text style={styles.abcdeLetterText}>{rule.letter}</Text>
                </View>
                <View style={styles.abcdeContent}>
                  <Text style={styles.abcdeTitle}>{rule.title}</Text>
                  <Text style={styles.abcdeDescription}>
                    {rule.description}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Prevention Tips */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Dicas de Prevenção</Text>
          {preventionTips.map((tip, index) => (
            <View key={index} style={styles.tipCard}>
              <View style={styles.tipHeader}>
                <View style={styles.tipIcon}>{tip.icon}</View>
                <View style={styles.tipHeaderContent}>
                  <Text style={styles.tipTitle}>{tip.title}</Text>
                  <Text style={styles.tipDescription}>{tip.description}</Text>
                </View>
              </View>
              <View style={styles.tipDetails}>
                {tip.details.map((detail, detailIndex) => (
                  <View key={detailIndex} style={styles.tipDetailItem}>
                    <CheckCircle size={16} color="#16a34a" />
                    <Text style={styles.tipDetailText}>{detail}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>

        {/* When to See a Doctor */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quando Procurar um Médico</Text>
          <View style={styles.warningCard}>
            <AlertTriangle size={24} color="#dc2626" />
            <View style={styles.warningContent}>
              <Text style={styles.warningTitle}>
                Procure ajuda médica se notar:
              </Text>
              <View style={styles.warningList}>
                <Text style={styles.warningItem}>
                  • Pinta que mudou de cor, tamanho ou forma
                </Text>
                <Text style={styles.warningItem}>
                  • Ferida que não cicatriza em 4 semanas
                </Text>
                <Text style={styles.warningItem}>
                  • Pinta que coça, sangra ou dói
                </Text>
                <Text style={styles.warningItem}>
                  • Aparecimento de nova pinta após os 30 anos
                </Text>
                <Text style={styles.warningItem}>
                  • Pinta com bordas irregulares ou assimétricas
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Call to Action */}
        <View style={styles.ctaSection}>
          <Text style={styles.ctaTitle}>Comece Hoje Mesmo</Text>
          <Text style={styles.ctaDescription}>
            A detecção precoce salva vidas. Use nossa ferramenta de análise
            regularmente e mantenha sua pele sempre protegida.
          </Text>
          <TouchableOpacity
            style={styles.ctaButton}
            onPress={() => router.push('/(tabs)/tutorial')}
          >
            <Text style={styles.ctaButtonText}>Fazer Análise Agora</Text>
          </TouchableOpacity>
        </View>

        {/* Resources */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recursos Úteis</Text>
          <View style={styles.resourcesCard}>
            <Text style={styles.resourcesTitle}>
              Organizações de Referência:
            </Text>
            <Text style={styles.resourceItem}>
              • Instituto Nacional de Câncer (INCA)
            </Text>
            <Text style={styles.resourceItem}>
              • Sociedade Brasileira de Dermatologia
            </Text>
            <Text style={styles.resourceItem}>• Fundação do Câncer</Text>
            <Text style={styles.resourceItem}>
              • Liga Brasileira de Dermatologia
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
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
  placeholder: {
    width: 40,
  },
  heroSection: {
    marginHorizontal: 20,
    marginBottom: 32,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  heroImage: {
    width: '100%',
    height: 200,
  },
  heroContent: {
    padding: 20,
  },
  heroTitle: {
    fontSize: 24,
    fontFamily: 'Inter-SemiBold',
    color: '#1e293b',
    marginBottom: 12,
  },
  heroDescription: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#64748b',
    lineHeight: 24,
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Inter-SemiBold',
    color: '#1e293b',
    marginBottom: 16,
  },
  sectionDescription: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#64748b',
    lineHeight: 24,
    marginBottom: 20,
  },
  statsContainer: {
    gap: 12,
  },
  statCard: {
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  statIcon: {
    marginBottom: 12,
  },
  statNumber: {
    fontSize: 28,
    fontFamily: 'Inter-SemiBold',
    color: '#1e293b',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#64748b',
    textAlign: 'center',
  },
  abcdeContainer: {
    gap: 12,
  },
  abcdeCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  abcdeLetter: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  abcdeLetterText: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#ffffff',
  },
  abcdeContent: {
    flex: 1,
  },
  abcdeTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1e293b',
    marginBottom: 4,
  },
  abcdeDescription: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#64748b',
    lineHeight: 20,
  },
  tipCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  tipIcon: {
    width: 48,
    height: 48,
    backgroundColor: '#f1f5f9',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  tipHeaderContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1e293b',
    marginBottom: 4,
  },
  tipDescription: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#64748b',
    lineHeight: 20,
  },
  tipDetails: {
    gap: 8,
  },
  tipDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tipDetailText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#64748b',
    marginLeft: 8,
    lineHeight: 20,
  },
  warningCard: {
    backgroundColor: '#fef2f2',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  warningContent: {
    flex: 1,
    marginLeft: 16,
  },
  warningTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#dc2626',
    marginBottom: 12,
  },
  warningList: {
    gap: 6,
  },
  warningItem: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#991b1b',
    lineHeight: 20,
  },
  ctaSection: {
    marginHorizontal: 20,
    marginBottom: 32,
    backgroundColor: '#2563eb',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },
  ctaTitle: {
    fontSize: 24,
    fontFamily: 'Inter-SemiBold',
    color: '#ffffff',
    marginBottom: 12,
    textAlign: 'center',
  },
  ctaDescription: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#dbeafe',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
  },
  ctaButton: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 32,
    paddingVertical: 16,
  },
  ctaButtonText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#2563eb',
  },
  resourcesCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  resourcesTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1e293b',
    marginBottom: 12,
  },
  resourceItem: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#64748b',
    lineHeight: 24,
  },
});
