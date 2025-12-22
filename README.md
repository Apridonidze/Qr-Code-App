# QR Code App

A modern **QR Code Generator and Scanner** built with **React + Vite**.  
Users can generate QR codes from text or URLs, preview them instantly, download them as images, and scan QR codes using their device camera.

---

## Features

- Generate QR codes from text or URLs  
- Download generated QR codes as PNG  
- Scan QR codes using device camera  
- Responsive design (mobile & desktop)
- Input & Error Handling

---

## Use Case

QR codes are widely used for:
- Website sharing  
- Event tickets  
- Wi-Fi credentials  
- Business cards  

This app provides a fast and simple way to **create and scan QR codes without relying on third-party services**.

---

## Screenshots

![Alt text](./src//design/Screenshot%202025-12-22%20113550.png)
![Alt text](./src//design/Screenshot%202025-12-22%20113601.png)
![Alt text](./src//design/Screenshot%202025-12-22%20113631.png)
![Alt text](./src//design/Screenshot%202025-12-22%20113757.png)
---

## Tech Stack

- **React** – UI development  
- **Vite** – Fast build tool  
- **Bootstrap + Css** - Styling

---

## Project Structure

Qr-Code-App/
│
├── node_modules/               # Installed dependencies
│
├── src/
│   ├── components/
│   │   ├── Download.jsx        # Download generated QR code
│   │   ├── GenerateInput.jsx   # Input field for QR generation
│   │   ├── ReaderInput.jsx     # Input / camera logic for QR reader
│   │   └── ReaderOutput.jsx    # Displays scanned QR result
│   │
│   ├── design/
│   │   ├── Screenshot 2025-12-xx.png   # UI screenshots
│   │   ├── Screenshot 2025-12-xx.png
│   │   ├── Screenshot 2025-12-xx.png
│   │   └── Screenshot 2025-12-xx.png
│   │
│   ├── pages/
│   │   ├── QrGenerator.jsx     # QR code generator page
│   │   └── QrReader.jsx        # QR code reader page
│   │
│   ├── App.jsx                 # Root application component
│   ├── main.css                # Global styles
│   └── main.jsx                # Application entry point
│
├── .gitignore                  # Git ignored files
├── eslint.config.js             # ESLint configuration
├── index.html                  # HTML entry file
├── package.json                # Project metadata & scripts
├── package-lock.json           # Dependency lock file
├── vite.config.js              # Vite configuration
└── README.md                   # Project documentation


## Installation

Follow these steps to run the project locally on your machine.

### Prerequisites
Make sure you have the following installed:
- **Node.js**
- **npm**

---

### 1. Clone the repository

bash git clone https://github.com/Apridonidze/Qr-Code-App.git 
cd Qr-Code-App

### 2. Install Dependencies

npm install

### 3. Start the development server

npm run dev

### 4. Open in browser

After Starting The Server, Open Your Browser And Visit : http://localhost:5173

---

## Build For Production

### 1. Create Production Build 

npm run build


### 2. Preview Build

npm run preview
