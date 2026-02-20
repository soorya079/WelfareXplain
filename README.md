
# WelfareXplain

WelfareXplain is an Explainable AI–driven digital welfare assistance platform focused on elderly citizens and farmers in India. It helps users discover eligible government schemes, understand eligibility decisions with clear explanations, and verify authentic government links.

## 🚀 Features

*   **Eligibility Engine**: Checks user profile against scheme criteria.
*   **Explainable AI (XAI)**: Visualizes the decision logic (Pass/Fail for each rule).
*   **Chatbot Assistant**: Answers queries about schemes.
*   **Link Verification**: Detects fake/scam URLs and verifies official government domains.
*   **Modern UI**: Built with Next.js, Tailwind CSS, and Framer Motion.

## 🛠️ Tech Stack

*   **Frontend**: Next.js 14 (App Router), Tailwind CSS, Framer Motion, Lucide Icons.
*   **Backend**: Node.js, Express.js.
*   **Data**: JSON-based scheme rules (extensible to MongoDB/PostgreSQL).

## 📦 Project Structure

```
WelfareXplain/
├── client/                 # Next.js Frontend
│   ├── app/                # App Router Pages (Home, Verify, Schemes, About)
│   ├── components/         # Reusable Components (Navbar, Chatbot, SchemeCard)
│   └── ...
├── server/                 # Node.js Backend
│   ├── data/               # Scheme Data (JSON)
│   ├── routes/             # API Routes
│   ├── services/           # Logic (Eligibility, Chatbot, Verification)
│   └── index.js            # Server Entry Point
└── ...
```

## ⚡ Setup Instructions

### Prerequisites
*   Node.js (v18 or higher) installed.

### 1. Backend Setup
1.  Navigate to the `server` directory:
    ```bash
    cd server
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the server:
    ```bash
    node index.js
    ```
    *The server runs on `http://localhost:5000`*

### 2. Frontend Setup
1.  Open a new terminal and navigate to the `client` directory:
    ```bash
    cd client
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
4.  Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🧪 Testing the Application

1.  **Check Eligibility**: Go to the Home page, fill in the form (e.g., Occupation: Farmer, Income: 200000), and click "Check Eligibility". Expand the result cards to see the AI explanation.
2.  **Verify Links**: Go to the "Verify Link" page, paste a URL (e.g., `https://pmkisan.gov.in`), and verify it. Try a fake one to see the warning.
3.  **Chatbot**: Click the floating chat icon, ask "Hello" or "Tell me about PM-KISAN".

## 🛡️ Security Note
This is a prototype. In a production environment, ensure to:
*   Use a real database (PostgreSQL/MongoDB).
*   Implement proper authentication.
*   Set up environment variables for sensitive keys.

---
**Developed for WelfareXplain Initiative**
