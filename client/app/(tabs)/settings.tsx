import React, { useState } from 'react';
import {
  View,
  Modal,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import {
  User,
  Bell,
  Shield,
  CircleHelp as HelpCircle,
  FileText,
  LogOut,
  ChevronRight,
  Moon,
  Globe,
  Download,
  X,
} from 'lucide-react-native';

const LGPD_TEXT = `
# Termos de Uso e Política de Privacidade

**Última atualização:** 28 de outubro de 2025

Bem-vindo ao **SkinCancer AI**, um aplicativo protótipo desenvolvido para fins educacionais e de pesquisa no contexto de Trabalho de Conclusão de Curso (TCC).

---

## 1. Aceitação dos Termos
Ao utilizar este aplicativo, você concorda com estes Termos de Uso e nossa Política de Privacidade. Se não concordar, por favor, não utilize o app.

---

## 2. Finalidade do Aplicativo
- Este é um **protótipo acadêmico**.
- **Não substitui diagnóstico médico**.
- As análises são geradas por um modelo de inteligência artificial treinado com dados públicos.
- **Nenhum dado pessoal identificável é coletado**.

---

## 3. Dados Coletados
- **Imagens enviadas**: armazenadas temporariamente no Amazon S3 com URLs assinadas (expiram em 1 hora).
- **Nenhum dado biométrico ou pessoal** é retido.
- **Nenhum cadastro ou login** é necessário.

---

## 4. Armazenamento e Segurança
- Imagens e relatórios são armazenados em bucket privado no AWS S3.
- Acesso apenas via URLs temporárias (presigned).
- Dados são **excluídos automaticamente após 30 dias**.

---

## 5. LGPD (Lei Geral de Proteção de Dados)
Este aplicativo **cumpre os princípios da LGPD**:
- **Finalidade**: apenas análise de imagem.
- **Adequação**: uso limitado ao necessário.
- **Transparência**: você sabe exatamente o que é feito.
- **Segurança**: criptografia em trânsito (HTTPS) e em repouso.
- **Direito de acesso**: você pode baixar seu relatório a qualquer momento.

---

## 6. Limitação de Responsabilidade
- O resultado da IA **não é diagnóstico médico**.
- Em caso de dúvida, **consulte um dermatologista**.
- Os desenvolvedores **não se responsabilizam** por uso indevido.

---

## 7. Alterações nos Termos
Podemos atualizar estes termos. O uso contínuo implica aceitação.

---

**Desenvolvido por:** Estudante de [Seu Nome]  
**Orientador:** [Nome do Professor]  
**Instituição:** [Sua Universidade]

---

*Este é um projeto acadêmico. Não comercial. Sem fins lucrativos.*
`;

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const settingsSections = [
    {
      title: 'Conta',
      items: [
        {
          icon: <User size={20} color="#64748b" />,
          title: 'Perfil do usuário',
          subtitle: 'Editar informações pessoais',
          onPress: () =>
            Alert.alert('Perfil', 'Editar perfil não implementado'),
        },
        {
          icon: <Bell size={20} color="#64748b" />,
          title: 'Notificações',
          subtitle: 'Lembretes e alertas',
          rightComponent: (
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: '#e2e8f0', true: '#93c5fd' }}
              thumbColor={notifications ? '#2563eb' : '#ffffff'}
            />
          ),
        },
        {
          icon: <Moon size={20} color="#64748b" />,
          title: 'Modo escuro',
          subtitle: 'Alterar aparência do app',
          rightComponent: (
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: '#e2e8f0', true: '#93c5fd' }}
              thumbColor={darkMode ? '#2563eb' : '#ffffff'}
            />
          ),
        },
      ],
    },
    {
      title: 'Dados e Privacidade',
      items: [
        {
          icon: <Download size={20} color="#64748b" />,
          title: 'Exportar dados',
          subtitle: 'Baixar histórico de análises',
          onPress: () =>
            Alert.alert('Exportar', 'Funcionalidade em desenvolvimento'),
        },
        {
          icon: <Shield size={20} color="#64748b" />,
          title: 'Privacidade',
          subtitle: 'Controle de dados pessoais',
          onPress: () =>
            Alert.alert('Privacidade', 'Configurações de privacidade'),
        },
        {
          icon: <Globe size={20} color="#64748b" />,
          title: 'Idioma',
          subtitle: 'Português (Brasil)',
          onPress: () => Alert.alert('Idioma', 'Seleção de idioma'),
        },
      ],
    },
    {
      title: 'Suporte',
      items: [
        {
          icon: <HelpCircle size={20} color="#64748b" />,
          title: 'Central de ajuda',
          subtitle: 'FAQ e tutoriais',
          onPress: () =>
            Alert.alert('Ajuda', 'Central de ajuda não implementada'),
        },
        {
          icon: <FileText size={20} color="#64748b" />,
          title: 'Termos de uso',
          subtitle: 'Políticas e condições',
          onPress: () => openTermsModal,
          // Alert.alert(
          //   'Termos de uso',
          //   'Termos de uso p/ testes de aplicação em implementação ...'
          // ),
        },
      ],
    },
  ];

  const [showTermsModal, setShowTermsModal] = useState(false);

  const openTermsModal = () => {
    setShowTermsModal(true);
  };

  const closeTermsModal = () => {
    setShowTermsModal(false);
  };

  const handleLogout = () => {
    Alert.alert('Sair da conta', 'Tem certeza de que deseja sair?', [
      {
        text: 'Cancelar',
        style: 'cancel',
      },
      {
        text: 'Sair',
        style: 'destructive',
        onPress: () => router.replace('/(auth)/signin'),
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Modal
          visible={showTermsModal}
          animationType="slide"
          presentationStyle="pageSheet"
          onRequestClose={closeTermsModal}
        >
          <SafeAreaView style={modalStyles.container}>
            <View style={modalStyles.header}>
              <Text style={modalStyles.title}>Termos de Uso e LGPD</Text>
              <TouchableOpacity
                onPress={closeTermsModal}
                style={modalStyles.closeButton}
              >
                <X size={24} color="#1e293b" />
              </TouchableOpacity>
            </View>

            <ScrollView
              style={modalStyles.content}
              showsVerticalScrollIndicator={true}
            >
              <Text style={modalStyles.text}>{LGPD_TEXT}</Text>
            </ScrollView>

            <View style={modalStyles.footer}>
              <TouchableOpacity
                style={[modalStyles.button, modalStyles.acceptButton]}
                onPress={closeTermsModal}
              >
                <Text style={modalStyles.acceptButtonText}>Aceito</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[modalStyles.button, modalStyles.cancelButton]}
                onPress={closeTermsModal}
              >
                <Text style={modalStyles.cancelButtonText}>Fechar</Text>
              </TouchableOpacity>
            </View>
          </SafeAreaView>
        </Modal>
        <View style={styles.header}>
          <Text style={styles.title}>Configurações</Text>
        </View>

        {/* User Profile Card */}
        <TouchableOpacity style={styles.profileCard}>
          <View style={styles.avatar}>
            <User size={32} color="#2563eb" />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>Default User</Text>
            <Text style={styles.profileEmail}>teste@email.com</Text>
          </View>
          <ChevronRight size={20} color="#64748b" />
        </TouchableOpacity>

        {/* Settings Sections */}
        {settingsSections.map((section, sectionIndex) => (
          <View key={sectionIndex} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.sectionContent}>
              {section.items.map((item, itemIndex) => (
                <TouchableOpacity
                  key={itemIndex}
                  style={[
                    styles.settingItem,
                    itemIndex === section.items.length - 1 && styles.lastItem,
                  ]}
                  onPress={item.onPress}
                >
                  <View style={styles.settingIcon}>{item.icon}</View>
                  <View style={styles.settingContent}>
                    <Text style={styles.settingTitle}>{item.title}</Text>
                    <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
                  </View>
                  <View style={styles.settingRight}>
                    {item.rightComponent || (
                      <ChevronRight size={20} color="#64748b" />
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <LogOut size={20} color="#ef4444" />
          <Text style={styles.logoutText}>Sair da conta</Text>
        </TouchableOpacity>

        {/* App Version */}
        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>Versão 1.0.0 (Protótipo)</Text>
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
  title: {
    fontSize: 28,
    fontFamily: 'Inter-SemiBold',
    color: '#1e293b',
  },
  profileCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  avatar: {
    width: 60,
    height: 60,
    backgroundColor: '#eff6ff',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1e293b',
    marginBottom: 2,
  },
  profileEmail: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#64748b',
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1e293b',
    marginBottom: 12,
    marginLeft: 4,
  },
  sectionContent: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  lastItem: {
    borderBottomWidth: 0,
  },
  settingIcon: {
    width: 40,
    height: 40,
    backgroundColor: '#f8fafc',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    color: '#1e293b',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#64748b',
  },
  settingRight: {
    marginLeft: 16,
  },
  logoutButton: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#fecaca',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  logoutText: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    color: '#ef4444',
    marginLeft: 8,
  },
  versionContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  versionText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#94a3b8',
  },
});

const modalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  title: {
    fontSize: 20,
    fontFamily: 'Inter-SemiBold',
    color: '#1e293b',
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f1f5f9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  text: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#475569',
    lineHeight: 22,
  },
  footer: {
    flexDirection: 'row',
    padding: 20,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  acceptButton: {
    backgroundColor: '#2563eb',
  },
  acceptButtonText: {
    color: '#ffffff',
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
  },
  cancelButton: {
    backgroundColor: '#f1f5f9',
  },
  cancelButtonText: {
    color: '#475569',
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
  },
});
