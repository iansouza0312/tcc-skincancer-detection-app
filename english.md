# Skin Cancer Detection Mobile App 🚀

## Description 📝

This project is a mobile application developed for the early identification of potentially cancerous skin lesions using Artificial Intelligence (AI) and Computer Vision techniques. 📱 The app captures images via smartphone cameras and analyzes them with a Convolutional Neural Network (CNN) model to provide preliminary assessments. It serves as a complementary tool for preventive health screenings, emphasizing accessibility for vulnerable communities. This work was developed as part of a Bachelor's thesis in Computer Science at Universidade Paulista. 🎓

The application integrates AI for image classification, a user-friendly interface, and secure backend services. ⚠️ **It does not replace professional medical diagnosis but encourages users to seek expert advice.**

## Key Foundations 🧱

- **Software Engineering** 🔧: Follows structured practices like requirements analysis, use case diagrams, and agile integration for frontend, backend, and AI.
- **Software Quality** ✅: Focus on testing, performance (e.g., <5s analysis), stability, and LGPD compliance. Metrics: accuracy, recall, false negatives.
- **Convolutional Neural Networks (CNN)** 🤖: Based on EfficientNetB0 with transfer learning. Processes images via convolution 🔍, pooling ⏬, and fully connected layers for detecting patterns in lesions (e.g., benign vs. malignant). Achieves ~80% accuracy on ISIC data.
- **Computer Vision** 👁️: Image preprocessing and feature extraction for real-time lesion analysis.
- **Mobile Development** 📲: React Native for cross-platform (Android/iOS) with intuitive UX.
- **Backend** 🌐: FastAPI hosted on Render, Cloudflare R2 for storage.

## Features ✨

- User registration and login 🔑
- Image capture/upload and AI analysis 📸
- Risk reports with education/recommendations 📄
- Analysis history with PDF downloads ⬇️
- Intuitive UI with settings and privacy controls 🛡️

## Technologies Used 🛠️

- **Frontend**: React Native, JavaScript/TypeScript, Figma 🎨, Gemini AI for images, Mermaid for diagrams, Storybook 📖
- **Backend**: Python, FastAPI, TensorFlow 🤖, Pillow/NumPy for images
- **AI/Data**: EfficientNetB0 CNN, ISIC/PAD-UFES-20 datasets
- **Infra**: Render 🌥️, Cloudflare R2, Docker 🐳
- **Tools**: Google Colab, Axios, Swagger, GitHub 📂

## Quick Start ⚡

1. Clone: `git clone https://github.com/your-repo/skin-cancer-app.git` 📥
2. Install: Frontend - `npm install`; Backend - `pip install -r requirements.txt` 🔄
3. Run: Frontend - `npx react-native run-android`; Backend - `uvicorn main:app --reload` 🏃

## Usage Tips 💡

- Launch app, login, analyze image, view results! 🌟
- Needs internet for backend. 📡
- Prototype: Accuracy ~80% on test data, but consult doctors! 🩺

## FAQs ❓

- **Why CNN?** Efficient for mobile image analysis. 📊
- **Limitations?** Drops to ~60% on mobile photos; needs custom models. 📉

## Contributors 👥

- Ana Beatriz Maia Ribeiro
- Ash Celestine Ferreira Nani
- ... (full list in thesis)

Advisor: Prof. MSc. Elcio Hideiti Shiguemori

## License 📜

MIT License - see [LICENSE](./LICENSE.txt) file.

For details, check the thesis! 📚
