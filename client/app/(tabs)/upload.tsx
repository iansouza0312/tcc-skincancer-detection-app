import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  Animated,
  Modal,
  ToastAndroid,
} from "react-native";
import { router } from "expo-router";
import { CameraView, CameraType, useCameraPermissions } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import {
  Camera,
  Image as ImageIcon,
  Zap,
  Shield,
  Clock,
  Info,
  ArrowRight,
} from "lucide-react-native";
import * as Linking from "expo-linking";

// Replace with your computer's IP address (same Wi-Fi network as device)
const BASE_URL = "your_host_adress"; //use in presentation

export default function UploadScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<CameraType>("back");
  const [showCamera, setShowCamera] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [showDisclaimerModal, setShowDisclaimerModal] = useState(true);
  // testando funcao do video

  const handlePickerImage = async () => {
    const { granted } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!granted) {
      Alert.alert(
        "Permissão necessária",
        "Permita que sua aplicação acesse as imagens",
      );
    } else {
      const { assets, canceled } = await ImagePicker.launchImageLibraryAsync({
        allowsEditing: true,
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        base64: false,
        aspect: [4, 4],
        quality: 1,
      });

      if (canceled) {
        ToastAndroid.show("Operação cancelada", ToastAndroid.SHORT);
      } else {
        return;
      }
    }
  };

  const handleDownloadPDF = async () => {
    if (!analysisResult?.pdfUrl) {
      Alert.alert("Erro", "Relatório não disponível.");
      return;
    }

    try {
      const opened = await Linking.openURL(analysisResult.pdfUrl);
      if (!opened) {
        Alert.alert("Erro", "Não foi possível abrir o PDF.");
      }
    } catch (error) {
      Alert.alert("Erro", "Falha ao abrir o relatório.");
    }
  };

  // finishing test video function
  const progressAnim = useRef(new Animated.Value(0)).current;
  const cameraRef = useRef<CameraView>(null);

  const pickImage = async () => {
    try {
      // Request permissions
      const { status } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permissão Negada",
          "Precisamos de permissão para acessar a galeria.",
        );
        return null;
      }

      // Launch image picker with updated mediaTypes
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images, // use enum from expo-image-picker
        allowsEditing: false,
        quality: 1,
        exif: false, // Disable EXIF to avoid metadata issues
      });

      // Detailed logging of result
      console.log("Image Picker Raw Result:", JSON.stringify(result, null, 2));

      // Validate result
      if (result.canceled || !result.assets || result.assets.length === 0) {
        console.log("Image selection canceled or no assets returned");
        Alert.alert("Cancelado", "Nenhuma imagem foi selecionada.");
        return null;
      }

      const asset = result.assets[0];
      console.log("Selected Asset:", {
        uri: asset.uri,
        fileName: asset.fileName,
        mimeType: asset.mimeType,
        width: asset.width,
        height: asset.height,
      });

      // Validate MIME type
      if (
        !asset.mimeType ||
        !["image/jpeg", "image/png"].includes(asset.mimeType)
      ) {
        Alert.alert("Erro", "Por favor, selecione uma imagem JPEG ou PNG.");
        return null;
      }

      // Validate URI and size
      if (!asset.uri) {
        Alert.alert("Erro", "URI da imagem inválida.");
        return null;
      }
      if (asset.fileSize && asset.fileSize > 10 * 1024 * 1024) {
        Alert.alert("Erro", "Imagem muito grande. Máximo 10MB.");
        return null;
      }

      return asset;
    } catch (error: any) {
      console.error("Error picking image:", {
        message: error.message,
        stack: error.stack,
        code: error.code,
      });
      Alert.alert("Erro", `Falha ao selecionar imagem: ${error.message}`);
      return null;
    }
  };

  const uploadImage = async (formBody: FormData) => {
    try {
      console.log("Sending request to:", BASE_URL);
      console.log("FormData contents:", {
        file: {
          uri: (formBody as any).get("file")?.uri,
          name: (formBody as any).get("file")?.name,
          type: (formBody as any).get("file")?.type,
        },
      });

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 60000);

      const response = await fetch(BASE_URL, {
        method: "POST",
        body: formBody,
        signal: controller.signal,
      });

      console.log("Response status:", response.status);

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }

      const responseData = await response.json();
      console.log("Upload successful:", responseData);
      return responseData;
    } catch (error: any) {
      console.error("Detailed upload error:", {
        message: error.message,
        stack: error.stack,
        code: error.code,
      });
      let errorMsg = "Falha na conexão com o servidor.";
      if (error.name === "AbortError") {
        errorMsg =
          "Tempo limite excedido (60s). Verifique sua conexão ou o servidor.";
      } else if (error.message.includes("Network request failed")) {
        errorMsg = "Falha na rede. Verifique o IP do servidor e rede Wi-Fi.";
      }
      Alert.alert(
        "Erro de Rede",
        `${errorMsg}\n\nDica: Use o IP da máquina (ex: 192.168.18.4). Teste com 'curl -X POST ${BASE_URL} -F "file=@/path/to/image.jpg"'`,
      );
      throw error;
    }
  };

  const uploadImageProcess = async () => {
    // 1. Request gallery permission
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permissão Negada", "Precisamos de acesso à galeria.");
      return;
    }

    // 2. Launch image picker
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
      exif: false,
    });

    if (result.canceled || !result.assets || result.assets.length === 0) {
      ToastAndroid.show("Seleção cancelada", ToastAndroid.SHORT);
      return;
    }

    const asset = result.assets[0];

    // 3. Validate
    if (!asset.uri) {
      Alert.alert("Erro", "Imagem inválida: sem URI.");
      return;
    }

    // iOS fix: normalize MIME type
    let mimeType = asset.mimeType?.toLowerCase() || "image/jpeg";
    if (mimeType === "image/jpg") mimeType = "image/jpeg";

    // Validate allowed types
    if (
      !mimeType.startsWith("image/") ||
      !["image/jpeg", "image/png"].includes(mimeType)
    ) {
      Alert.alert("Erro", "Selecione uma imagem JPEG ou PNG.");
      return;
    }

    // Size check
    if (asset.fileSize && asset.fileSize > 10 * 1024 * 1024) {
      Alert.alert("Erro", "Imagem muito grande. Máximo: 10 MB.");
      return;
    }

    // 4. Show preview
    setSelectedImage(asset.uri);

    // 5. Build FormData – iOS-safe
    const fileName = asset.fileName
      ? asset.fileName
      : `image_${Date.now()}.${mimeType === "image/png" ? "png" : "jpg"}`;

    const formBody = new FormData();
    formBody.append("file", {
      uri: asset.uri,
      name: fileName,
      type: mimeType,
    } as any);

    try {
      // 6. Upload
      const responseData = await uploadImage(formBody);
      console.log("Upload OK:", responseData);

      // Alert.alert('Upload concluído', 'Iniciando análise...');
      await analyzeImage(); // Auto-analyze
    } catch (error: any) {
      console.error("Upload failed:", error);
      setSelectedImage(null);
      // Alert.alert(
      //   'Erro',
      //   'Falha ao enviar. Verifique a conexão ou tente outra imagem.'
      // );
    }
  };

  // Standalone test function for image picker
  const testImagePicker = async () => {
    try {
      const { status } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permissão Negada",
          "Precisamos de permissão para acessar a galeria.",
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images, // use enum from expo-image-picker
        allowsEditing: false,
        quality: 1,
        exif: false,
      });

      console.log("Test Image Picker Result:", JSON.stringify(result, null, 2));

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        console.log("Test Selected Asset:", {
          uri: asset.uri,
          fileName: asset.fileName,
          mimeType: asset.mimeType,
          width: asset.width,
          height: asset.height,
          fileSize: asset.fileSize,
        });
        if (
          !asset.mimeType ||
          !["image/jpeg", "image/png"].includes(asset.mimeType)
        ) {
          Alert.alert("Erro", "Por favor, selecione uma imagem JPEG ou PNG.");
          return;
        }
        if (!asset.uri) {
          Alert.alert("Erro", "URI da imagem inválida.");
          return;
        }
        if (asset.fileSize && asset.fileSize > 10 * 1024 * 1024) {
          Alert.alert("Erro", "Imagem muito grande. Máximo 10MB.");
          return;
        }
        Alert.alert("Sucesso", `Imagem selecionada: ${asset.uri}`);
      } else {
        Alert.alert("Cancelado", "Nenhuma imagem foi selecionada.");
      }
    } catch (error: any) {
      console.error("Test Image Picker Error:", {
        message: error.message,
        stack: error.stack,
        code: error.code,
      });
      Alert.alert("Erro", `Falha ao selecionar imagem: ${error.message}`);
    }
  };

  const features = [
    {
      icon: <Zap size={24} color="#2563eb" />,
      title: "Análise Instantânea",
      description: "Resultados em segundos usando IA avançada",
    },
    {
      icon: <Shield size={24} color="#16a34a" />,
      title: "Detecção Precisa",
      description: "Algoritmos treinados com milhares de imagens",
    },
    {
      icon: <Clock size={24} color="#ea580c" />,
      title: "Histórico Completo",
      description: "Acompanhe a evolução ao longo do tempo",
    },
  ];

  const handleTakePhoto = async () => {
    const perm = await requestPermission();
    const hasPermission = perm?.granted ?? permission?.granted ?? false;
    if (!hasPermission) {
      Alert.alert(
        "Permissão Negada",
        "Precisamos de permissão para acessar a câmera.",
      );
      return;
    }
    setShowCamera(true);
  };

  const capturePhoto = async () => {
    if (cameraRef.current) {
      try {
        const photo = await cameraRef.current.takePictureAsync({ quality: 1 });
        setSelectedImage(photo.uri);
        setShowCamera(false);
      } catch (error: any) {
        console.error("Error capturing photo:", error);
        Alert.alert(
          "Erro",
          `Não foi possível capturar a foto: ${error.message}`,
        );
      }
    }
  };

  const analyzeImage = async () => {
    if (!selectedImage) {
      Alert.alert("Erro", "Nenhuma imagem selecionada");
      return;
    }

    setIsAnalyzing(true);
    setAnalysisComplete(false);

    progressAnim.setValue(0);
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 3500,
      useNativeDriver: false,
    }).start();

    try {
      const formData = new FormData();
      formData.append("file", {
        uri: selectedImage,
        name: "image.jpg",
        type: "image/jpeg",
      } as any);

      console.log("Sending analysis request to:", BASE_URL);
      console.log("FormData contents (analyze):", {
        file: {
          uri: selectedImage,
          name: "image.jpg",
          type: "image/jpeg",
        },
      });

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 60000);

      const result = await fetch(BASE_URL, {
        method: "POST",
        body: formData,
        signal: controller.signal,
      });

      console.log("Analysis response status:", result.status);

      clearTimeout(timeoutId);

      if (!result.ok) {
        const errorText = await result.text();
        throw new Error(`HTTP ${result.status}: ${errorText}`);
      }

      const resultData = await result.json();
      console.log("Analysis successful:", resultData);

      const predictions = resultData.predictions[0];
      setAnalysisResult({
        id: `REPORT_${Date.now()}`,
        primary: {
          result:
            predictions.top1.classe === "benign"
              ? "normal"
              : "possivel_anormal",
          confidence: predictions.top1.confiança,
          location: "Área detectada",
          description: predictions.overview,
        },
        recommendations: [
          "Realize autoexames mensais",
          "Aplique protetor solar FPS 30+ diariamente",
          "Consulte um dermatologista se houver mudanças na lesão",
        ],
        pdfUrl: resultData.pdf_url,
      });

      setIsAnalyzing(false);
      setAnalysisComplete(true);
    } catch (error: any) {
      setIsAnalyzing(false);
      console.error("Detailed analysis error:", {
        message: error.message,
        stack: error.stack,
        code: error.code,
      });
      let errorMsg = "Falha na conexão com o servidor.";
      if (error.name === "AbortError") {
        errorMsg =
          "Tempo limite excedido (60s). Verifique sua conexão ou o servidor.";
      } else if (error.message.includes("Network request failed")) {
        errorMsg = "Falha na rede. Verifique o IP do servidor e rede Wi-Fi.";
      }
      Alert.alert(
        "Erro de Rede",
        `${errorMsg}\n\nDica: Use o IP da máquina (ex: 192.168.18.4). Teste com 'curl -X POST ${BASE_URL} -F "file=@/path/to/image.jpg"'`,
      );
    }
  };

  const viewFullReport = () => {
    if (analysisResult?.pdfUrl) {
      Alert.alert(
        "Relatório",
        `Abrindo relatório em: ${analysisResult.pdfUrl}`,
      );
    } else {
      router.push({
        pathname: "/report-details",
        params: { reportId: analysisResult.id },
      });
    }
  };

  const startNewAnalysis = () => {
    setSelectedImage(null);
    setAnalysisComplete(false);
    setAnalysisResult(null);
  };

  const goToPreventionInfo = () => {
    router.push("/prevention-info");
  };

  if (showCamera) {
    return (
      <View style={styles.cameraContainer}>
        <CameraView ref={cameraRef} style={styles.camera} facing={facing}>
          <View style={styles.cameraOverlay}>
            <View style={styles.cameraHeader}>
              <TouchableOpacity
                style={styles.cameraHeaderButton}
                onPress={() => setShowCamera(false)}
              >
                <Text style={styles.cameraHeaderText}>Cancelar</Text>
              </TouchableOpacity>
              <Text style={styles.cameraTitle}>
                Posicione a lesão no centro
              </Text>
              <TouchableOpacity
                style={styles.cameraHeaderButton}
                onPress={() => setFacing(facing === "back" ? "front" : "back")}
              >
                <Text style={styles.cameraHeaderText}>Virar</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.cameraGuide}>
              <View style={styles.focusFrame} />
              <Text style={styles.guideText}>
                Mantenha a câmera estável e bem iluminada
              </Text>
            </View>

            <View style={styles.cameraControls}>
              <TouchableOpacity
                style={styles.captureButton}
                onPress={capturePhoto}
              >
                <View style={styles.captureButtonInner} />
              </TouchableOpacity>
            </View>
          </View>
        </CameraView>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Modal
        visible={showDisclaimerModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowDisclaimerModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Aviso Importante</Text>
            <Text style={styles.modalText}>
              Este aplicativo não substitui a análise de um especialista. Se
              você suspeitar de algo, procure um médico o mais breve possível.
            </Text>
            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => setShowDisclaimerModal(false)}
            >
              <Text style={styles.modalButtonText}>Entendi</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Análise de Pele</Text>
          <Text style={styles.subtitle}>
            Tire uma foto clara da área que deseja analisar
          </Text>
        </View>

        {selectedImage ? (
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: selectedImage }}
              style={styles.selectedImage}
            />

            {isAnalyzing && (
              <View style={styles.analysisOverlay}>
                <View style={styles.loadingContainer}>
                  <View style={styles.loadingSpinner} />
                  <Text style={styles.loadingText}>Analisando imagem...</Text>
                  <Text style={styles.loadingSubtext}>
                    Gerando relatório médico detalhado
                  </Text>

                  <View style={styles.progressContainer}>
                    <View style={styles.progressBar}>
                      <Animated.View
                        style={[
                          styles.progressFill,
                          {
                            width: progressAnim.interpolate({
                              inputRange: [0, 1],
                              outputRange: ["0%", "100%"],
                            }),
                          },
                        ]}
                      />
                    </View>
                    <Animated.Text style={styles.progressText}>
                      {progressAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: ["0%", "100%"],
                      })}
                    </Animated.Text>
                  </View>
                </View>
              </View>
            )}

            {analysisComplete && analysisResult && (
              <View style={styles.resultContainer}>
                <View style={styles.resultHeader}>
                  <View
                    style={[
                      styles.resultIcon,
                      {
                        backgroundColor:
                          analysisResult.primary.result === "normal"
                            ? "#dcfce7"
                            : "#fed7aa",
                      },
                    ]}
                  >
                    {analysisResult.primary.result === "normal" ? (
                      <Shield size={24} color="#16a34a" />
                    ) : (
                      <Info size={24} color="#ea580c" />
                    )}
                  </View>
                  <View style={styles.resultInfo}>
                    <Text style={styles.resultTitle}>
                      {analysisResult.primary.result === "normal"
                        ? "Resultado Normal"
                        : "Requer Atenção"}
                    </Text>
                    <Text style={styles.resultConfidence}>
                      Confiança: {analysisResult.primary.confidence}%
                    </Text>
                  </View>
                </View>

                <Text style={styles.resultDescription}>
                  {analysisResult.primary.description}
                </Text>

                {analysisResult.secondary && (
                  <>
                    <View style={[styles.resultHeader, { marginTop: 20 }]}>
                      <View
                        style={[
                          styles.resultIcon,
                          {
                            backgroundColor:
                              analysisResult.secondary.result === "normal"
                                ? "#dcfce7"
                                : "#ffedd5",
                          },
                        ]}
                      >
                        <Info size={24} color="#d97706" />
                      </View>
                      <View style={styles.resultInfo}>
                        <Text style={styles.resultTitle}>
                          Possível Alternativa:{" "}
                          {analysisResult.secondary.result === "normal"
                            ? "Normal"
                            : "Requer Atenção"}
                        </Text>
                        <Text style={styles.resultConfidence}>
                          Probabilidade: {analysisResult.secondary.confidence}%
                        </Text>
                      </View>
                    </View>

                    <Text style={styles.resultDescription}>
                      {analysisResult.secondary.description}
                    </Text>
                  </>
                )}

                <View style={styles.resultActions}>
                  <TouchableOpacity
                    style={styles.reportButton}
                    // onPress={viewFullReport}
                    onPress={handleDownloadPDF}
                  >
                    <Text style={styles.reportButtonText}>
                      Acessar Relatório Completo
                    </Text>
                    <ArrowRight size={16} color="#ffffff" />
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.newAnalysisButton}
                    onPress={startNewAnalysis}
                  >
                    <Text style={styles.newAnalysisButtonText}>
                      Realizar Nova Análise
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {!isAnalyzing && !analysisComplete && (
              <View style={styles.actionButtons}>
                <TouchableOpacity
                  style={styles.analyzeButton}
                  onPress={analyzeImage}
                >
                  <Text style={styles.analyzeButtonText}>Analisar Imagem</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.retakeButton}
                  onPress={() => setSelectedImage(null)}
                >
                  <Text style={styles.retakeButtonText}>Tirar Nova Foto</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        ) : (
          <>
            <View style={styles.uploadOptions}>
              <TouchableOpacity
                style={styles.uploadButton}
                onPress={handleTakePhoto}
              >
                <Camera size={32} color="#2563eb" />
                <Text style={styles.uploadButtonText}>Tirar Foto</Text>
                <Text style={styles.uploadButtonSubtext}>
                  Use a câmera para capturar
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.uploadButton}
                // onPress={testImagePicker}
                onPress={uploadImageProcess} // Keep test function for debugging
              >
                <ImageIcon size={32} color="#2563eb" />
                <Text style={styles.uploadButtonText}>Galeria</Text>
                <Text style={styles.uploadButtonSubtext}>
                  Escolha uma imagem existente
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.featuresSection}>
              <Text style={styles.featuresTitle}>
                Por que escolher nossa análise?
              </Text>
              {features.map((feature, index) => (
                <View key={index} style={styles.featureCard}>
                  <View style={styles.featureIcon}>{feature.icon}</View>
                  <View style={styles.featureContent}>
                    <Text style={styles.featureTitle}>{feature.title}</Text>
                    <Text style={styles.featureDescription}>
                      {feature.description}
                    </Text>
                  </View>
                </View>
              ))}
            </View>

            <TouchableOpacity
              style={styles.preventionButton}
              onPress={goToPreventionInfo}
            >
              <Info size={20} color="#2563eb" />
              <Text style={styles.preventionButtonText}>
                Saiba mais sobre a importância da prevenção do câncer de pele
              </Text>
              <ArrowRight size={16} color="#2563eb" />
            </TouchableOpacity>

            <View style={styles.disclaimer}>
              <Text style={styles.disclaimerText}>
                ⚠️ Esta análise é apenas informativa e não substitui consulta
                médica profissional.
              </Text>
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  scrollContent: {
    padding: 20,
    paddingTop: 60,
  },
  header: {
    alignItems: "center",
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontFamily: "Inter-SemiBold",
    color: "#1e293b",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    fontFamily: "Inter-Regular",
    color: "#64748b",
    textAlign: "center",
    lineHeight: 24,
  },
  uploadOptions: {
    flexDirection: "row",
    marginBottom: 32,
    gap: 12,
  },
  uploadButton: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#e2e8f0",
    borderStyle: "dashed",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  uploadButtonText: {
    fontSize: 16,
    fontFamily: "Inter-SemiBold",
    color: "#1e293b",
    marginTop: 12,
    marginBottom: 4,
  },
  uploadButtonSubtext: {
    fontSize: 12,
    fontFamily: "Inter-Regular",
    color: "#64748b",
    textAlign: "center",
  },
  imageContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  selectedImage: {
    width: 280,
    height: 280,
    borderRadius: 16,
    marginBottom: 24,
  },
  analysisOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 24,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingContainer: {
    alignItems: "center",
    padding: 32,
  },
  loadingSpinner: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: "#e2e8f0",
    borderTopColor: "#2563eb",
    marginBottom: 16,
  },
  loadingText: {
    fontSize: 18,
    fontFamily: "Inter-SemiBold",
    color: "#ffffff",
    marginBottom: 4,
  },
  loadingSubtext: {
    fontSize: 14,
    fontFamily: "Inter-Regular",
    color: "#cbd5e1",
    textAlign: "center",
    marginBottom: 24,
  },
  progressContainer: {
    width: 200,
    alignItems: "center",
  },
  progressBar: {
    width: "100%",
    height: 4,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 2,
    marginBottom: 8,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#2563eb",
    borderRadius: 2,
  },
  progressText: {
    fontSize: 12,
    fontFamily: "Inter-Medium",
    color: "#ffffff",
  },
  resultContainer: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    width: "100%",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  resultHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  resultIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  resultInfo: {
    flex: 1,
  },
  resultTitle: {
    fontSize: 18,
    fontFamily: "Inter-SemiBold",
    color: "#1e293b",
    marginBottom: 4,
  },
  resultConfidence: {
    fontSize: 14,
    fontFamily: "Inter-Regular",
    color: "#64748b",
  },
  resultDescription: {
    fontSize: 14,
    fontFamily: "Inter-Regular",
    color: "#64748b",
    lineHeight: 20,
    marginBottom: 20,
  },
  resultActions: {
    gap: 12,
  },
  reportButton: {
    backgroundColor: "#2563eb",
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  reportButtonText: {
    fontSize: 16,
    fontFamily: "Inter-SemiBold",
    color: "#ffffff",
    marginRight: 8,
  },
  newAnalysisButton: {
    backgroundColor: "transparent",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    alignItems: "center",
  },
  newAnalysisButtonText: {
    fontSize: 16,
    fontFamily: "Inter-Medium",
    color: "#64748b",
  },
  actionButtons: {
    width: "100%",
    gap: 12,
  },
  analyzeButton: {
    backgroundColor: "#2563eb",
    borderRadius: 12,
    paddingHorizontal: 32,
    paddingVertical: 16,
    shadowColor: "#2563eb",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  analyzeButtonText: {
    fontSize: 16,
    fontFamily: "Inter-SemiBold",
    color: "#ffffff",
    textAlign: "center",
  },
  retakeButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  retakeButtonText: {
    fontSize: 14,
    fontFamily: "Inter-Medium",
    color: "#2563eb",
    textAlign: "center",
  },
  featuresSection: {
    marginBottom: 32,
  },
  featuresTitle: {
    fontSize: 20,
    fontFamily: "Inter-SemiBold",
    color: "#1e293b",
    marginBottom: 20,
    textAlign: "center",
  },
  featureCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 20,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  featureIcon: {
    width: 48,
    height: 48,
    backgroundColor: "#f1f5f9",
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontFamily: "Inter-SemiBold",
    color: "#1e293b",
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    fontFamily: "Inter-Regular",
    color: "#64748b",
    lineHeight: 20,
  },
  preventionButton: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#dbeafe",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  preventionButtonText: {
    flex: 1,
    fontSize: 14,
    fontFamily: "Inter-Medium",
    color: "#2563eb",
    marginHorizontal: 12,
  },
  disclaimer: {
    backgroundColor: "#fef3c7",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#fbbf24",
  },
  disclaimerText: {
    fontSize: 14,
    fontFamily: "Inter-Regular",
    color: "#92400e",
    textAlign: "center",
    lineHeight: 20,
  },
  cameraContainer: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  cameraOverlay: {
    flex: 1,
    backgroundColor: "transparent",
  },
  cameraHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  cameraHeaderButton: {
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  cameraHeaderText: {
    color: "#ffffff",
    fontSize: 14,
    fontFamily: "Inter-Medium",
  },
  cameraTitle: {
    color: "#ffffff",
    fontSize: 16,
    fontFamily: "Inter-SemiBold",
  },
  cameraGuide: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  focusFrame: {
    width: 200,
    height: 200,
    borderWidth: 2,
    borderColor: "#ffffff",
    borderRadius: 12,
    marginBottom: 20,
  },
  guideText: {
    color: "#ffffff",
    fontSize: 14,
    fontFamily: "Inter-Regular",
    textAlign: "center",
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  cameraControls: {
    alignItems: "center",
    paddingBottom: 80,
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 4,
    borderColor: "#ffffff",
  },
  captureButtonInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#ffffff",
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 24,
    width: "80%",
    alignItems: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  modalTitle: {
    fontSize: 20,
    fontFamily: "Inter-SemiBold",
    color: "#1e293b",
    marginBottom: 12,
    textAlign: "center",
  },
  modalText: {
    fontSize: 16,
    fontFamily: "Inter-Regular",
    color: "#64748b",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 24,
  },
  modalButton: {
    backgroundColor: "#2563eb",
    borderRadius: 12,
    paddingHorizontal: 32,
    paddingVertical: 12,
  },
  modalButtonText: {
    fontSize: 16,
    fontFamily: "Inter-SemiBold",
    color: "#ffffff",
  },
});
