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
  Upload,
  Calendar,
  Shield,
  TrendingUp,
  TriangleAlert as AlertTriangle,
  CircleCheck as CheckCircle,
} from 'lucide-react-native';

export default function Home() {
  const recentScans = [
    {
      id: 1,
      date: '2024-01-15',
      result: 'normal',
      location: 'Braço direito',
    },
    {
      id: 2,
      date: '2024-01-10',
      result: 'atenção',
      location: 'Rosto',
    },
    {
      id: 3,
      date: '2024-01-05',
      result: 'normal',
      location: 'Pernas',
    },
  ];

  const getResultIcon = (result: string) => {
    switch (result) {
      case 'normal':
        return <CheckCircle size={20} color="#16a34a" />;
      case 'atenção':
        return <AlertTriangle size={20} color="#ea580c" />;
      default:
        return <AlertTriangle size={20} color="#64748b" />;
    }
  };

  const getResultColor = (result: string) => {
    switch (result) {
      case 'normal':
        return '#dcfce7';
      case 'atenção':
        return '#fed7aa';
      default:
        return '#f1f5f9';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>Olá!</Text>
          <Text style={styles.subtitle}>Como está sua pele hoje?</Text>
        </View>

        {/* Hero Card */}
        <TouchableOpacity
          style={styles.heroCard}
          onPress={() => router.push('/(tabs)/tutorial')}
        >
          <View style={styles.heroContent}>
            <View style={styles.heroText}>
              <Text style={styles.heroTitle}>Nova Análise</Text>
              <Text style={styles.heroSubtitle}>
                Tire uma foto e receba uma análise instantânea
              </Text>
            </View>
            <View style={styles.heroIcon}>
              <Upload size={32} color="#ffffff" />
            </View>
          </View>
        </TouchableOpacity>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Calendar size={24} color="#2563eb" />
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Análises este mês</Text>
          </View>
          <View style={styles.statCard}>
            <Shield size={24} color="#16a34a" />
            <Text style={styles.statNumber}>95%</Text>
            <Text style={styles.statLabel}>Resultados normais</Text>
          </View>
        </View>

        {/* Recent Scans */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Análises Recentes</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>Ver todas</Text>
            </TouchableOpacity>
          </View>

          {recentScans.map((scan) => (
            <TouchableOpacity key={scan.id} style={styles.scanCard}>
              <View
                style={[
                  styles.scanResult,
                  { backgroundColor: getResultColor(scan.result) },
                ]}
              >
                {getResultIcon(scan.result)}
              </View>
              <View style={styles.scanDetails}>
                <Text style={styles.scanLocation}>{scan.location}</Text>
                <Text style={styles.scanDate}>{scan.date}</Text>
              </View>
              <View style={styles.scanStatus}>
                <Text
                  style={[
                    styles.scanStatusText,
                    {
                      color: scan.result === 'normal' ? '#16a34a' : '#ea580c',
                    },
                  ]}
                >
                  {scan.result === 'normal' ? 'Normal' : 'Requer atenção'}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Health Tips */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Dicas de Saúde</Text>
          <View style={styles.tipCard}>
            <Image
              source={require('../../assets/images/img_00.jpg')}
              style={styles.tipImage}
            />
            <View style={styles.tipContent}>
              <Text style={styles.tipTitle}>Proteção Solar Diária</Text>
              <Text style={styles.tipDescription}>
                Use protetor solar mesmo em dias nublados. A radiação UV pode
                causar danos à pele.
              </Text>
            </View>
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
    padding: 20,
    paddingTop: 60,
  },
  header: {
    marginBottom: 24,
  },
  greeting: {
    fontSize: 32,
    fontFamily: 'Inter-SemiBold',
    color: '#1e293b',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#64748b',
  },
  heroCard: {
    backgroundColor: '#2563eb',
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#2563eb',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  heroContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroText: {
    flex: 1,
  },
  heroTitle: {
    fontSize: 20,
    fontFamily: 'Inter-SemiBold',
    color: '#ffffff',
    marginBottom: 4,
  },
  heroSubtitle: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#dbeafe',
    lineHeight: 20,
  },
  heroIcon: {
    width: 56,
    height: 56,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    marginBottom: 32,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statNumber: {
    fontSize: 24,
    fontFamily: 'Inter-SemiBold',
    color: '#1e293b',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#64748b',
    textAlign: 'center',
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1e293b',
  },
  seeAllText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#2563eb',
  },
  scanCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  scanResult: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  scanDetails: {
    flex: 1,
  },
  scanLocation: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    color: '#1e293b',
    marginBottom: 2,
  },
  scanDate: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#64748b',
  },
  scanStatus: {
    alignItems: 'flex-end',
  },
  scanStatusText: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
  },
  tipCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  tipImage: {
    width: '100%',
    height: 120,
  },
  tipContent: {
    padding: 16,
  },
  tipTitle: {
    fontSize: 16,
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
});
