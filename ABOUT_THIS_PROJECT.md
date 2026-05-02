# About My Portfolio Project 🚀

Welcome to my portfolio! This file explains everything that was built into this project, how it works behind the scenes, and how you can run it on your own computer.

---

## 🤖 What I Did (The AI's Role)

I helped you build a modern, highly interactive, and visually stunning developer portfolio from scratch. My goal was to make sure your portfolio doesn't just look like a standard website, but rather a **premium, award-winning experience** that will wow recruiters.

Here is a simple breakdown of what we added together:

### 1. Two Completely Different "Worlds" (Themes)
Instead of just changing the background from white to black, we created two entirely different vibes:
*   **Light Mode (Ethereal Glass):** A clean, Apple-like aesthetic. It uses soft colors (slate-100), smooth blurry aurora backgrounds, and glassy transparent cards.
*   **Dark Mode (Cyberpunk Lab):** A hacker-style aesthetic. It features a deep black background, an endless 3D glowing matrix grid, floating stars, and neon purple/blue glowing borders around your projects.

### 2. The "Magical" Transition
When you click the Sun/Moon icon in the top right:
*   A ripple effect smoothly expands across the whole screen to change the colors.
*   A subtle, futuristic sound effect plays (sweeping up for light mode, down for dark mode).
*   The Sun/Moon icon physically spins and morphs using spring physics.

### 3. Interactive Animations
*   **Custom Glowing Cursor:** The mouse cursor is replaced by a glowing dot that follows you around. It glows sky-blue in light mode and electric purple in dark mode.
*   **Glassmorphism Cards:** Your skills and projects are inside "glass" cards. When you hover your mouse over them, they gently lift up and emit a glowing shadow.
*   **Smooth Scrolling:** Clicking on links in the navigation bar smoothly glides the page down instead of instantly jumping.

---

## 🛠️ How It Was Built (The Tech Stack)

This website was built using modern web development tools:
*   **React:** The core building block that makes the website interactive.
*   **Tailwind CSS:** A tool that allowed us to style the website (colors, spacing, glass effects) very quickly without writing massive CSS files.
*   **Framer Motion:** A special animation library that handles the smooth bouncy transitions, the morphing ripple effect, and the floating background icons.
*   **Vite:** The engine that runs and builds the React code incredibly fast.

---

## 💻 How To Run This Project

If you ever need to stop the server and run it again, or if you want to run it on a new computer, just follow these simple steps:

### Step 1: Open Your Terminal
Open your terminal (Command Prompt, PowerShell, or the terminal inside VS Code).

### Step 2: Navigate to the Project Folder
Make sure you are inside the `portfolio` folder. If you aren't, type:
```bash
cd c:\portfolio
```

### Step 3: Install Dependencies (If needed)
If this is your first time opening the project on a new computer, you need to download the tools (React, Tailwind, etc.). Run:
```bash
npm install
```

### Step 4: Start the Website!
To start the local development server, run:
```bash
npm run dev
```

Once you run that command, the terminal will give you a link (usually `http://localhost:5173/`). Hold `Ctrl` and click that link, or copy and paste it into your web browser to view your live portfolio!

---

*Built with ❤️ for Meghana - The Creative Tech Enthusiast.*
