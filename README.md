# JanMitra - Citizen Services & Government Schemes Platform

JanMitra is a modern, responsive, and robust web application designed to act as a centralized citizen services portal. It helps citizens across India discover, filter, and understand various central and state government welfare schemes tailored to their specific needs.

## 🚀 Features

- **Global Language Support (i18n):** Full support for English, Hindi, and Telugu, instantly translating the entire UI, ensuring maximum accessibility for citizens across different states.
- **Smart Eligibility Filtering:** Dynamic filtering system that allows users to find schemes based on category (Farmers, Students, Women, Entrepreneurs, etc.), state, age, and income.
- **Trusted Information Source:** Built with a government-first aesthetic, prioritizing clarity, trust, and official information. (All scheme names remain in their official designations like *PM-KISAN*).
- **Latest Updates & Announcements:** Keep citizens informed with live alerts regarding application deadlines, new scheme launches, and scam awareness.
- **Responsive Modern UI:** Designed with a professional, institutional feel, enhanced by subtle, tasteful animations (including a rotating Ashoka Chakra watermark).

## 🛠️ Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React

## 📦 Installation & Setup

1. **Clone the repository:**
   \`\`\`bash
   git clone https://github.com/your-username/JanMitra.git
   cd JanMitra
   \`\`\`

2. **Install dependencies:**
   \`\`\`bash
   npm install
   \`\`\`

3. **Run the development server:**
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000) to view the application.

## 📂 Project Structure

- \`src/app\`: Next.js App Router pages (Home, Schemes directory, Dashboards).
- \`src/components\`: Reusable UI components organized by feature (Home, Schemes, UI).
- \`src/lib\`: Core utilities, context providers (e.g., \`LanguageContext.tsx\`), translations, and mock data.

## 🌐 Localization

Translations are managed via a custom \`LanguageContext.tsx\` and a centralized \`translations.ts\` dictionary. The architecture supports easy expansion to additional regional languages.

## 📜 License

This project is licensed under the MIT License.
