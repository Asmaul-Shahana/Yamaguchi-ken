# 🗾 Yamaguchi Prefecture Web App

A beautiful, interactive React + Vite web application showcasing Yamaguchi Prefecture (山口県), Japan. Features an interactive map, famous landmarks, traditional cuisine, cultural festivals, and unique local products.

## 🌐 Live Demo

**[View Live Site](YOUR_DEPLOYMENT_URL_HERE)** ← _Add your Vercel deployment URL here_

> **Note:** Replace `YOUR_DEPLOYMENT_URL_HERE` with your actual deployment URL (e.g., `https://yamaguchi-app.vercel.app`)

## ✨ Features

- 📍 **Interactive Map** - Leaflet-powered map showing Yamaguchi's location and distance from Tokyo
- 🏯 **Famous Places** - Carousel showcasing iconic landmarks like Kintaikyo Bridge, Motonosumi Shrine, and Akiyoshidai
- 🍜 **Local Cuisine** - Display of traditional Yamaguchi foods including Fugu, Kawara Soba, and Iwakuni Sushi
- 🎎 **Cultural Festivals** - Information about major festivals throughout the year
- 🎨 **Traditional Crafts** - Showcase of unique local products like Hagi-yaki pottery
- 🚄 **Distance Calculator** - Real-time calculation of distance and Shinkansen travel time from Tokyo
- 🌏 **Japanese Language Interface** - Authentic presentation in Hiragana and Kanji

## 🛠️ Technologies Used

- **React 18** - Modern UI library
- **Vite** - Fast build tool and dev server
- **React Leaflet** - Interactive maps
- **Leaflet** - Map visualization
- **React Icons** - Icon library
- **CSS3** - Custom styling with responsive design

## 📁 Project Structure

```
yamaguchi/
├── yamaguchi-app/
│   ├── src/
│   │   ├── App.jsx          # Main application component
│   │   ├── main.jsx         # Application entry point
│   │   └── styles.css       # Global styles
│   ├── public/              # Static assets (images)
│   ├── index.html           # HTML template
│   ├── package.json         # Dependencies
│   └── vite.config.js       # Vite configuration
└── README.md               # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd yamaguchi
   ```

2. **Navigate to the app directory**
   ```bash
   cd yamaguchi-app
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   - Navigate to `http://localhost:5173` (or the URL shown in your terminal)

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 📦 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |

## 🎨 Features Breakdown

### Map Integration
- Shows Yamaguchi Prefecture's location on Japan map
- Interactive Leaflet map with markers for Tokyo and Shin-Yamaguchi
- Polyline showing approximate Shinkansen route
- Distance calculations using Haversine formula

### Content Sections
1. **Famous Places (ゆうめいな ばしょ)**
   - Kintaikyo Bridge (錦帯橋)
   - Motonosumi Shrine (元乃隅神社)
   - Akiyoshidai & Akiyoshido Cave (秋吉台・秋芳洞)
   - Iwakuni Castle (岩国城)
   - Rurikoji Temple (瑠璃光寺)

2. **Famous Food (ゆうめいな たべもの)**
   - Iwakuni Sushi (いわくにずし)
   - Kawara Soba (瓦そば)
   - Fugu (河豚)
   - Musashi Ice Cream (むさし)

3. **Festivals (まつり・ぶんか)**
   - Kintaikyo Festival (April 29)
   - Yamaguchi Gion Festival (July 20-27)
   - Shimonoseki Strait Festival (May 2-4)

4. **Traditional Products (とくべつな せいひん)**
   - Hagi-yaki Pottery (萩焼)
   - Ouchi-nuri Lacquerware (大内塗)
   - Akama Inkstone (赤間硯)

## 🌍 Deployment

This project is configured for deployment on **Vercel**.

### Deploy to Vercel

1. **Install Vercel CLI** (if not already installed)
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   cd yamaguchi-app
   vercel
   ```

3. **Follow the prompts** to complete deployment

Alternatively, connect your GitHub repository to Vercel for automatic deployments on every push.

## 📄 License

This project is a demo application created for educational purposes.

## 🙏 Acknowledgments

- Content sources: Wikipedia (Yamaguchi Prefecture, Shimonoseki, Shin-Yamaguchi Station)
- Map data: OpenStreetMap contributors
- Icons: React Icons
- Fonts: Noto Sans JP, Inter

## 📧 Contact

For questions or feedback about this project, please open an issue on GitHub.

---

Made with ❤️ for Yamaguchi Prefecture
