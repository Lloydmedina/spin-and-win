# 🎯 Spin the Wheel - Winner Selection App

A modern, interactive web application for randomly selecting winners from a pool of participants. Perfect for contests, giveaways, team selection, and any scenario where you need fair, random selection with visual flair!

## ✨ Features

### 🎪 Multiple Input Methods
- **Manual Entry**: Type names one by one
- **Bulk Entry**: Paste multiple names (newline or comma-separated)  
- **File Upload**: Upload CSV or TXT files with participant names

### 🎮 Interactive Spinning Wheel
- Beautiful animated wheel with vibrant colors
- Smooth spinning animations using Framer Motion
- Dynamic segment sizing based on number of participants
- Visual pointer for clear winner indication

### 🏆 Configurable Winner Selection
- Select multiple winners in a single spin
- Choose whether to remove winners from the pool
- Sequential winner announcements with animations
- Real-time winner history tracking

### 📊 Winner Management
- Animated winner display with celebrations
- Complete winner history with timestamps
- Download results as CSV file
- Statistics tracking (total spins, unique winners)
- Reset functionality for new rounds

### 🎨 Modern UI/UX
- Responsive design that works on all devices
- Tailwind CSS for beautiful, consistent styling
- Smooth animations and transitions
- Intuitive, user-friendly interface

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation
1. Clone or download this repository
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the App
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Building for Production
```bash
npm run build
```

## 🎯 How to Use

1. **Add Participants**:
   - Type names individually in the "Add Participant" field
   - Use bulk entry to paste multiple names at once
   - Upload a CSV or TXT file with participant names

2. **Configure the Spin**:
   - Set the number of winners per spin
   - Choose whether to remove winners from the participant pool

3. **Spin the Wheel**:
   - Click "SPIN THE WHEEL!" to start the selection
   - Watch the animated wheel spin
   - See winners announced one by one

4. **Manage Results**:
   - View winner history and statistics
   - Download results as CSV
   - Reset for new rounds when needed

## 🛠️ Technical Stack

- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS 3
- **Animations**: Framer Motion
- **File Handling**: Native File API
- **State Management**: React Hooks

---

Enjoy spinning and may the odds be ever in your favor! 🍀