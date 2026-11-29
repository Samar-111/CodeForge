# 🧠 VibeCode – AI-Powered Web IDE

**VibeCode** is a blazing-fast, cloud-ready, AI-integrated web IDE built in the browser using **Next.js 15 (App Router)**, **WebContainers**, **Monaco Editor**, and **Google Gemini API** (with a fallback to **local Ollama LLMs**). It features real-time in-browser code execution, an interactive terminal, and a smart AI assistant sidebar.
LIVE LINK- https://vibe-code-sage.vercel.app/

---

## 🚀 Key Features

*   👤 **OAuth Authentication** – Secure login using NextAuth v5 (Auth.js) with GitHub & Google OAuth.
*   🗂️ **Dynamic Project Explorer** – Full file tree management (create, rename, delete files/directories).
*   🎨 **Interactive Dashboard** – Manage your playgrounds with real-time search and template filters (React, Next.js, Express, Hono, Vue, Angular).
*   ⚙️ **In-Browser WebContainers** – Run Node.js runtimes, install npm packages, and execute server-side or client-side code directly in your browser.
*   💻 **Embedded xterm.js Terminal** – Fully interactive shell linked directly to the WebContainer runtime.
*   🖊️ **Monaco Code Editor** – Pro-level code editing with syntax highlighting, auto-formatting, and intelligent completions.
*   🤖 **Dual-Mode AI Engine**:
    *   **Primary (Cloud)**: Powered by Google Gemini (`gemini-2.5-flash`) for instant, high-quality code completion and chat responses.
    *   **Secondary (Local)**: Automatically falls back to local Ollama (`codellama:latest`) if no cloud API key is present.
*   💡 **AI Code Completion** – Trigger code completions with `Ctrl + Space` or double `Enter`, and accept recommendations with `Tab`.
*   💬 **AI Chat Assistant** – A sidebar chat module that understands your project files and helps write, explain, or refactor code.

---

## 🧱 Tech Stack

<p align="center">
  <!-- Framework & Language -->
  <img src="https://skillicons.dev/icons?i=nextjs,typescript,javascript" />
  <!-- UI & Styling -->
  <img src="https://skillicons.dev/icons?i=tailwind,html,css" />
  <!-- Authentication & Database -->
  <img src="https://skillicons.dev/icons?i=github,mongodb" />
  <!-- Development Tools -->
  <img src="https://skillicons.dev/icons?i=nodejs,npm,prisma" />
</p>

| Layer | Technology |
|---|---|
| **Framework** | Next.js 15 (App Router) |
| **Language** | TypeScript |
| **Database ORM** | Prisma Client (MongoDB) |
| **Authentication** | NextAuth v5 (Auth.js) |
| **AI Backend** | Google Gemini API + Ollama (Local Fallback) |
| **IDE Engine** | Monaco Editor |
| **Client Runtime** | WebContainers |
| **Terminal** | xterm.js |

---
## ScreenShots

<img width="1917" height="972" alt="Screenshot 2026-11-29 140424" src="https://github.com/user-attachments/assets/43f1f5e2-b053-40d6-88d9-c8a9d9370a01" />
<img width="1913" height="972" alt="Screenshot 2026-11-29 140437" src="https://github.com/user-attachments/assets/ae1e3087-fa30-42b3-becc-48eaadebb86b" />
<img width="1917" height="967" alt="Screenshot 2026-11-29 140506" src="https://github.com/user-attachments/assets/4f23c2e5-340e-4b22-820a-e1147d13d3f7" />


## 🛠️ Getting Started (Local Development)

### 1. Clone the Repository
```bash
git clone https://github.com/Samar-111/VibeCode.git
cd VibeCode
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Local Environment
Create a `.env.local` file in the root directory:
```env
DATABASE_URL="mongodb://127.0.0.1:27017/vibecode?replicaSet=rs0"
AUTH_SECRET="your_generate_secret_phrase"

# GitHub OAuth
AUTH_GITHUB_ID="your_github_client_id"
# GitHub Client Secret
AUTH_GITHUB_SECRET="your_github_client_secret"

# Google OAuth (Optional)
AUTH_GOOGLE_ID="your_google_client_id"
# Google Client Secret
AUTH_GOOGLE_SECRET="your_google_client_secret"

# Google Gemini API (Optional, falls back to Ollama if omitted)
GEMINI_API_KEY="your_gemini_api_key"
```

### 4. Push Database Schema
Ensure MongoDB is running locally, then push the Prisma schema:
```bash
npx prisma db push
```

### 5. Run the App
```bash
npm run dev
```
Open `http://localhost:3000` to access the editor.

---

## ☁️ Production Deployment (Vercel)

### 1. MongoDB Atlas Setup
1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Go to **Network Access** and add `0.0.0.0/0` to allow Vercel to connect.
3. Obtain your connection string. Make sure to specify a database name (e.g. `/vibecode`) in the path:
   `mongodb+srv://<username>:<password>@<cluster>.mongodb.net/vibecode?retryWrites=true&w=majority`

### 2. Register OAuth Apps
*   **GitHub**: Go to Developer Settings -> OAuth Apps. Set Homepage to your Vercel URL and authorization callback to `https://<your-vercel-domain>/api/auth/callback/github`.
*   **Google**: Go to Google Cloud Console -> Credentials. Set Javascript origins to your Vercel URL and redirect URIs to `https://<your-vercel-domain>/api/auth/callback/google`.

### 3. Configure Vercel Environment Variables
Add the following keys under **Project Settings -> Environment Variables** on Vercel:
*   `DATABASE_URL` (Your MongoDB Atlas URL)
*   `AUTH_SECRET` (A secure random string for AuthJS encryption)
*   `AUTH_GITHUB_ID` & `AUTH_GITHUB_SECRET` (GitHub credentials)
*   `AUTH_GOOGLE_ID` & `AUTH_GOOGLE_SECRET` (Google credentials, optional)
*   `GEMINI_API_KEY` (Your Gemini API Key, optional)

*Note: In NextAuth v5, `AUTH_URL` and `NEXTAUTH_URL` are not needed on Vercel as they are automatically resolved.*

### 4. Deploy and Push Schema
Run the database sync against your MongoDB Atlas cluster from your terminal:
```bash
# Temporarily paste your Atlas url in your local .env, then run:
npx prisma db push
```

Deploy your changes to Vercel. Next.js will build, package the starter templates via file-tracing rules, and launch your application!

---

## ⌨️ IDE Keyboard Shortcuts

*   `Ctrl + Space` / `Double Enter`: Request AI inline code suggestion.
*   `Tab`: Accept the inline code suggestion.

---

## 📄 License
This project is licensed under the [MIT License]
