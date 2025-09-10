
# Financial Fraud War Game AI Prompt Generator

A web application that helps students and teachers generate tailored AI prompts for the Financial Fraud War Game classroom activity. This tool creates specific prompts for ChatGPT, Claude, or other AI assistants to support each role in the educational fraud detection simulation.

![Financial Fraud War Game](https://img.shields.io/badge/Education-Financial%20Literacy-blue) ![Next.js](https://img.shields.io/badge/Built%20with-Next.js-black) ![TypeScript](https://img.shields.io/badge/Language-TypeScript-blue)

## 🎯 Purpose

The Financial Fraud War Game is an interactive classroom simulation where students play different roles in detecting financial statement fraud:

- **Fraud Team (Management)** - Manipulate financial statements using common fraud tactics
- **Audit Team** - Detect fraud using financial analysis and investigation techniques  
- **Gamemaster** - Facilitate the game and generate realistic evidence

This web app helps each role generate effective AI prompts to enhance their performance and learning outcomes.

## 🎮 Game Overview

The Financial Fraud War Game follows an 8-step interactive process:

1. **Setup** - Gamemaster generates base 2-year financial statements
2. **Manipulation** - Fraud team creates manipulated Year 3 statements
3. **Evidence Generation** - Gamemaster creates evidence packets (80% supportive, 20% suspicious)
4. **Preparation** - Teams prepare questions and defenses
5. **Challenge Round 1** - Live Q&A with AI-generated evidence
6. **Investigation** - Audit team selects forensic tactics
7. **Challenge Round 2** - Final investigation round
8. **Scoring** - Teams submit final reports and get scored

## 🛠️ Features

### For Gamemasters
- **Scenario Generator** - Create realistic 2-year financial statements for any industry
- **Evidence Packet Generator** - Generate news articles, memos, and supporting evidence
- **Forensic Evidence Generator** - Create additional investigation evidence based on audit tactics

### For Fraud Teams  
- **Statement Manipulation** - Generate realistic Year 3 manipulated financial statements
- **Defense Preparation** - Create convincing business explanations and justifications
- **Response Planning** - Prepare for audit team questions and challenges

### For Audit Teams
- **Ratio Analysis** - Generate comprehensive financial ratio analysis and red flag identification
- **Investigation Planning** - Create targeted questions and investigation strategies
- **Forensic Tactics** - Plan specific investigation techniques and evidence gathering

## 🏗️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI + shadcn/ui
- **Icons**: Lucide React
- **Deployment**: Ready for Vercel, Netlify, or any Node.js hosting

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd fraud_game_ai_prompts
```

2. **Install dependencies**
```bash
cd app
yarn install
# or
npm install
```

3. **Run development server**
```bash
yarn dev
# or
npm run dev
```

4. **Open in browser**
```
http://localhost:3000
```

### Build for Production

```bash
yarn build
yarn start
# or
npm run build
npm run start
```

## 📋 How to Use

### 1. Choose Your Role
Navigate to the homepage and select your role:
- **Gamemaster** - Generate scenarios and evidence
- **Fraud Team** - Create manipulated statements and defenses
- **Audit Team** - Analyze ratios and plan investigations

### 2. Fill in Your Data
Each role has specific forms to input:
- Company details and industry
- Financial statement numbers
- Chosen fraud tactics or investigation areas
- Specific tool selection

### 3. Generate AI Prompts
Click the "Generate Prompt" button to create tailored AI prompts with:
- Specific instructions for your chosen AI assistant
- Your data integrated into the prompt
- Professional context and requirements
- Clear output formatting instructions

### 4. Copy and Use
- Copy the generated prompt with one click
- Paste into ChatGPT, Claude, or your preferred AI tool
- Get high-quality, role-specific assistance

## 🎓 Educational Context

This tool supports high school financial literacy and business education with focus on:

- **Financial Statement Analysis** - Understanding key ratios and red flags
- **Professional Skepticism** - Developing critical thinking skills
- **AI-Assisted Learning** - Using technology to enhance investigation techniques
- **Business Ethics** - Understanding fraud detection and prevention
- **Collaborative Learning** - Working in teams with different objectives

## 🏭 Supported Industries

The tool generates content for multiple business sectors:
- **Retail** - Clothing stores, consumer goods
- **Hospitality** - Restaurants, hotels, entertainment
- **Technology** - Software companies, apps, SaaS
- **Manufacturing** - Production, assembly, industrial
- **Electronics** - Hardware, consumer electronics

## 🔍 Key Financial Ratios

The app focuses on 5 essential ratios appropriate for high school level:
- **Gross Margin %** - Profitability indicator
- **Net Profit Margin %** - Overall profitability  
- **Current Ratio** - Short-term liquidity
- **Inventory Days** - Inventory management efficiency
- **Accounts Receivable Days** - Collection efficiency

## 📁 Project Structure

```
fraud_game_ai_prompts/
├── app/                    # Main application directory
│   ├── app/               # Next.js app router pages
│   │   ├── page.tsx       # Homepage with role selection
│   │   ├── gamemaster/    # Gamemaster prompt generator
│   │   ├── fraud-team/    # Fraud team prompt generator
│   │   ├── audit-team/    # Audit team prompt generator
│   │   └── layout.tsx     # Root layout
│   ├── components/        # Reusable UI components
│   │   └── ui/           # shadcn/ui components
│   ├── lib/              # Utility functions
│   └── styles/           # Global styles
└── README.md             # This file
```

## 🤝 Contributing

This educational tool is designed for classroom use. To contribute:

1. Fork the repository
2. Create a feature branch
3. Make your changes with clear commit messages
4. Test with different scenarios and data
5. Submit a pull request

## 📖 Related Materials

This web app complements the complete Financial Fraud War Game package:
- **Student Handbooks** - Role guides and worksheets
- **Gamemaster Materials** - Facilitation guides and scoring sheets
- **Reference Materials** - Fraud tactics and investigation techniques

## 📧 Support

For questions about the Financial Fraud War Game or this prompt generator:
- Check the in-app instructions and examples
- Review the game materials and teacher guides
- Ensure all form fields are properly filled before generating prompts

## 📄 License

This educational tool is designed for classroom use in financial literacy education.

---

**Built for educators and students to enhance learning through AI-assisted financial fraud detection simulation.**
