# AI Interview Preparation Platform 🚀

An AI-powered interview preparation platform that helps candidates prepare for job interviews through personalized interview strategies, technical questions, skill gap analysis, and customized resume generation.

Built using the MERN stack and Google Gemini AI.

## 🎥 Project Demo
https://github.com/user-attachments/assets/880a6611-271e-4c00-8cb3-d103de6a1171

## 🌟 Overview

Preparing for interviews can be overwhelming, especially when candidates are unsure about which skills to focus on or what questions they might encounter.

This platform simplifies interview preparation by analyzing a candidate's resume or self-description against a target job description and generating a personalized preparation strategy using Generative AI.

Candidates can upload their resumes or provide a brief self-description to receive tailored interview preparation recommendations.

## ✨ Features

- **AI-Powered Interview Preparation:** Generate personalized interview strategies using Google Gemini.
- **Resume Upload:** Upload PDF resumes for automated profile analysis.
- **Self-Description Support:** Generate interview reports without uploading a resume.
- **Interview Match Score:** Evaluate how closely a candidate's profile matches the target job description.
- **Technical Interview Questions:** Generate relevant technical questions with explanations and suggested answers.
- **Behavioral Interview Questions:** Prepare for behavioral interviews with personalized questions and answer guidance.
- **Skill Gap Analysis:** Identify missing skills and categorize them by severity.
- **Personalized Preparation Plan:** Generate a structured, day-wise interview preparation roadmap.
- **AI Resume Generation:** Generate ATS-friendly resumes tailored to specific job descriptions.
- **PDF Export:** Download generated resumes as PDF documents.
- **User Authentication:** Register and log in to access personalized interview reports.

## 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript
- SCSS
- Axios
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Multer
- JWT Authentication

### Generative AI
- Google Gemini API
- Google GenAI SDK
- Zod
- Zod-to-JSON-Schema

### PDF Processing
- pdf-parse – Extract text from uploaded PDF resumes.
- Puppeteer – Convert AI-generated HTML resumes into PDF documents.

## ⚙️ How It Works

1. The user enters a target job description.
2. The user uploads a PDF resume or provides a self-description.
3. The backend processes the candidate information.
4. Google Gemini analyzes the candidate's profile against the job requirements.
5. The application generates:
   - Interview match score
   - Technical interview questions
   - Behavioral interview questions
   - Skill gaps
   - Personalized preparation plan
6. The generated report is stored in MongoDB.
7. The user can generate and download an ATS-friendly resume as a PDF.

## 📂 Project Structure

```text
GEN_AI/
│
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   └── services/
│   │
│   ├── server.js
│   └── package.json
│
├── Frontend/
│   ├── src/
│   │   ├── features/
│   │   ├── style/
│   │   └── App.jsx
│   │
│   └── package.json
│
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- MongoDB
- Git
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/shinjini-0208/ai-interview-preparation.git
```

```bash
cd ai-interview-preparation
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file inside the Backend directory and configure the environment variables required by the application.

At minimum, configure your Google Gemini API key and MongoDB connection details.

### 3. Frontend Setup

Open another terminal:

```bash
cd Frontend
npm install
```

Configure the frontend environment variables if required by your API configuration.

### 4. Run the Application

Start the backend and frontend using the development scripts configured in their respective `package.json` files.

The backend runs on port `3000` in the current development configuration.

Open the local frontend URL provided by Vite to access the application.

## 🔐 Environment Variables

Keep all API keys, database credentials, JWT secrets, and other sensitive information in local environment files.

Never commit `.env` files to GitHub.

Refer to the backend configuration and frontend API configuration for the exact environment variable names required.

## 🔮 Future Enhancements

- Mock interview simulation with AI-generated feedback.
- Real-time voice-based interview practice.
- Integration with additional AI models.
- Advanced candidate performance analytics.
- Interview progress tracking and personalized recommendations.
- Cloud deployment and production optimization.

## 👩‍💻 Author

**Shinjini Biswas**

Computer Science and Engineering Undergraduate

- GitHub: [@shinjini-0208](https://github.com/shinjini-0208)

---

⭐ If you find this project interesting, consider giving the repository a star!
