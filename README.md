# Aplicativo Móvel para Detecção de Câncer de Pele 🚀

## Descrição 📝

Este projeto é um aplicativo móvel desenvolvido para a identificação precoce de lesões cutâneas potencialmente cancerígenas utilizando técnicas de Inteligência Artificial (IA) e Visão Computacional. 📱 O app captura imagens por meio de câmeras de smartphones e as analisa com um modelo de Rede Neural Convolucional (CNN) para fornecer avaliações preliminares. Ele serve como uma ferramenta complementar para exames preventivos de saúde, priorizando acessibilidade para comunidades vulneráveis. Este trabalho foi desenvolvido como parte de um Trabalho de Conclusão de Curso (TCC) de Bacharelado em Ciência da Computação na Universidade Paulista. 🎓

O aplicativo integra IA para classificação de imagens, uma interface amigável ao usuário e serviços de backend seguros. ⚠️ **Ele não substitui o diagnóstico médico profissional, mas incentiva os usuários a buscarem orientação especializada.**

## Fundamentos Principais 🧱

- **Engenharia de Software** 🔧: Segue práticas estruturadas como análise de requisitos, diagramas de casos de uso e integração ágil para frontend, backend e IA.
- **Qualidade de Software** ✅: Ênfase em testes, desempenho (ex.: análise <5s), estabilidade e conformidade com LGPD. Métricas: acurácia, recall, falsos negativos.
- **Redes Neurais Convolucionais (CNN)** 🤖: Baseado em EfficientNetB0 com transfer learning. Processa imagens via convolução 🔍, pooling ⏬ e camadas conectadas para detectar padrões em lesões (ex.: benigno vs. maligno). Alcança ~80% de acurácia em dados ISIC.
- **Visão Computacional** 👁️: Pré-processamento de imagens e extração de características para análise em tempo real.
- **Desenvolvimento Móvel** 📲: React Native para multiplataforma (Android/iOS) com UX intuitiva.
- **Backend** 🌐: FastAPI hospedado no Render, Cloudflare R2 para armazenamento.

## Funcionalidades ✨

- Cadastro e login de usuário 🔑
- Captura/upload de imagem e análise por IA 📸
- Relatórios de risco com conteúdo educativo/recomendações 📄
- Histórico de análises com download em PDF ⬇️
- Interface intuitiva com configurações e controles de privacidade 🛡️

## Tecnologias Utilizadas 🛠️

- **Frontend**: React Native, JavaScript/TypeScript, Figma 🎨, Gemini AI para imagens, Mermaid para diagramas, Storybook 📖
- **Backend**: Python, FastAPI, TensorFlow 🤖, Pillow/NumPy para imagens
- **IA/Dados**: CNN EfficientNetB0, conjuntos ISIC/PAD-UFES-20
- **Infra**: Render 🌥️, Cloudflare R2, Docker 🐳
- **Ferramentas**: Google Colab, Axios, Swagger, GitHub 📂

## Início Rápido ⚡

1. Clone: `git clone https://github.com/seu-repo/app-cancer-pele.git` 📥
2. Instale: Frontend - `npm install`; Backend - `pip install -r requirements.txt` 🔄
3. Execute: Frontend - `npx react-native run-android`; Backend - `uvicorn main:app --reload` 🏃

## Dicas de Uso 💡

- Inicie o app, faça login, analise imagem, veja resultados! 🌟
- Precisa de internet para backend. 📡
- Protótipo: Acurácia ~80% em testes, mas consulte médicos! 🩺

## Perguntas Frequentes ❓

- **Por que CNN?** Eficiente para análise de imagens móveis. 📊
- **Limitações?** Cai para ~60% em fotos de celular; precisa de modelos customizados. 📉

## Contribuidores 👥

- Ana Beatriz Maia Ribeiro
- Ash Celestine Ferreira Nani
- ... (lista completa no TCC)

Orientador: Prof. MSc. Elcio Hideiti Shiguemori

## Licença 📜

Licença MIT - veja o arquivo [LICENSE](./LICENSE.txt).

Para detalhes, consulte o TCC! 📚
