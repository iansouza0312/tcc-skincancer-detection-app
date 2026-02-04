import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import { Info, ArrowLeft } from 'lucide-react-native';

export default function TutorialScreen() {
  const tips = [
    {
      image: '../../assets/images/tutorial_01.png',
      title: 'Iluminação Adequada',
      description:
        'Use luz natural ou uma fonte de luz brilhante e uniforme. Evite sombras diretas ou luzes fortes que possam distorcer as cores da pele. Posicione-se perto de uma janela durante o dia para melhores resultados.',
    },
    {
      image:
        'https://lh3.googleusercontent.com/gg-dl/AJfQ9KQrohVTczC3ckrDf-ygbmfCf_jtvRwo4GVSHV6maRG4b1lNyMlvxHyuQsXKGYqc3fWD3nsohEfKVL5unyMUkK1HEu92f6IO3HkpqHnCT43fP4yRjlzk3UhU-jLjzpo_bM2IE7Mg6IGOTx9lVSsDT4QISdz6PO4-GDUTmK0-J52S-uJx=s1024',
      title: 'Posicionamento Correto',
      description:
        'Posicione a lesão exatamente no centro do quadro. Mantenha o telefone a cerca de 10-15 cm de distância para capturar detalhes sem distorção. Certifique-se de que a área ao redor esteja visível para contexto.',
    },
    {
      image:
        'https://lh3.googleusercontent.com/gg-dl/AJfQ9KRnCTFvttVHYJaGAMH5CY9s--dLZSTCABNcHieMY8cGGr7JIU3zumzMk_rK_MA76eMWH4fkSOgT9mbk6igWWDlomOgcQtVooqgR6aSxLN2soHccpJ4NLnIYyYP8idvZHpmdu2DbTu9_8lT8j6Q7s4J54y2SUzAjyPKsX_u5q_yp3Ve3=s1024',
      title: 'Foco e Resolução',
      description:
        'Toque na tela para focar na lesão. Use a configuração de alta resolução na câmera. Evite zoom digital; aproxime-se fisicamente se necessário para manter a qualidade.',
    },
    {
      image:
        'https://thumbs.dreamstime.com/b/sticker-hand-holds-phone-holding-smartphone-person-uses-device-to-share-photo-online-app-social-media-engagement-flat-394789187.jpg',
      title: 'Estabilidade',
      description:
        'Mantenha o telefone estável com ambas as mãos ou apoie em uma superfície. Respire calmamente e evite movimentos ao capturar a foto para prevenir borrões.',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          {/* <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <ArrowLeft size={24} color="#2563eb" />
          </TouchableOpacity> */}
          <Text style={styles.title}>
            Instruções de como tirar uma boa foto para análise
          </Text>
          <Text style={styles.subtitle}>
            Siga estas orientações para obter imagens claras e precisas para
            análise
          </Text>
        </View>

        <View style={styles.tipsSection}>
          {tips.map((tip, index) => (
            <View key={index} style={styles.tipCard}>
              <Image
                source={{ uri: tip.image }}
                style={styles.tipImage}
                resizeMode="contain"
              />
              <View style={styles.tipContent}>
                <Text style={styles.tipTitle}>{tip.title}</Text>
                <Text style={styles.tipDescription}>{tip.description}</Text>
              </View>
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={styles.continueButton}
          onPress={() => router.push('/upload')} // Assumindo que a tela de upload é '/upload'
        >
          <Text style={styles.continueButtonText}>Continuar para Análise</Text>
        </TouchableOpacity>

        <View style={styles.disclaimer}>
          <Text style={styles.disclaimerText}>
            ⚠️ Lembre-se: Fotos de qualidade melhoram a precisão da análise de
            IA.
          </Text>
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
    padding: 20,
    paddingTop: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    left: -20,
    top: -20,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Inter-SemiBold',
    color: '#1e293b',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 24,
  },
  tipsSection: {
    marginBottom: 32,
  },
  tipCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  tipImage: {
    width: 200,
    height: 150,
    marginBottom: 16,
  },
  tipContent: {
    alignItems: 'center',
  },
  tipTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1e293b',
    marginBottom: 8,
    textAlign: 'center',
  },
  tipDescription: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#64748b',
    lineHeight: 20,
    textAlign: 'center',
  },
  continueButton: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 24,
  },
  continueButtonText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#ffffff',
  },
  disclaimer: {
    backgroundColor: '#fef3c7',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#fbbf24',
  },
  disclaimerText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#92400e',
    textAlign: 'center',
    lineHeight: 20,
  },
});
