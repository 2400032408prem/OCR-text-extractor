# OCR Text Extractor

A modern, AI-powered web application that extracts text from images using Optical Character Recognition (OCR) technology.

![OCR Text Extractor](https://img.shields.io/badge/React-18.0+-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## 🌟 Features

- **AI-Powered OCR**: Extract text from images using Tesseract.js
- **Real-time Processing**: See extraction progress with live progress bar
- **Privacy First**: All processing happens in your browser - no data sent to servers
- **Multiple Export Options**: Copy to clipboard or download as .txt file
- **User-Friendly Interface**: Clean, modern design with drag-and-drop support
- **No API Keys Required**: Completely free to use with no rate limits

## 🚀 Demo

Upload any image containing text and watch the magic happen!

Supported formats: PNG, JPG, JPEG

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (version 14 or higher)
- [npm](https://www.npmjs.com/) (comes with Node.js)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/2400032408prem/OCR-text-extractor.git
   cd OCR-text-extractor
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   
   The app will automatically open at `http://localhost:3000`

## 💻 Usage

1. Click the upload area or drag and drop an image
2. Wait for the OCR processing to complete
3. View the extracted text in the results panel
4. Copy to clipboard or download as a text file

### Best Results Tips:
- Use high-resolution, clear images
- Ensure good lighting and contrast
- Works best with printed text
- Avoid blurry or distorted images

## 🏗️ Built With

- **React** - Frontend framework
- **Tesseract.js** - OCR engine
- **Lucide React** - Icon library
- **CSS3** - Styling

## 📁 Project Structure

```
ocr-text-extractor/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── App.js          # Main application component
│   ├── App.css         # Application styles
│   ├── index.js        # Entry point
│   └── index.css       # Global styles
├── package.json
└── README.md
```

## 🎯 Key Technologies

- **Tesseract.js**: Open-source OCR library that runs in the browser
- **React Hooks**: useState for state management
- **FileReader API**: For image processing
- **Blob API**: For file downloads

## 🚀 Deployment

### Deploy to Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy the `build` folder to Netlify

### Deploy to Vercel

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

**Prem**
- GitHub: [@2400032408prem](https://github.com/2400032408prem)

## 🙏 Acknowledgments

- Tesseract.js for the amazing OCR engine
- React community for the excellent documentation
- Lucide for the beautiful icons

## 📧 Contact

Have questions or suggestions? Feel free to open an issue or reach out!

---

⭐ Star this repository if you find it helpful!