# Handwritten Text Generator

A beautiful web application for creating and editing text that looks like it's written on ruled notebook paper. Perfect for generating handwritten-style documents, notes, or creative writing.

![Screenshot](screenshot.png)

## Features

- **Realistic Notebook Appearance**: A4-sized pages with ruled lines, subtle paper texture, and photographic tilt effect
- **Multiple Pages**: Add and navigate between multiple pages like a real notebook
- **Handwriting Fonts**: Choose from various handwriting-style fonts including custom fonts (Eager, New French) and web fonts
- **Blue Ballpoint Styling**: Text appears in classic blue ballpoint pen color
- **PDF Export**: Export your entire document as a high-quality PDF with all pages
- **Responsive Design**: Clean, minimal interface with a compact ribbon toolbar
- **Real-time Editing**: Live text editing with instant visual feedback

## Demo

Try it live at [your-deployment-url]

## Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/handwritten-text-generator.git
cd handwritten-text-generator
```

2. Install dependencies:
```bash
pnpm install
```

3. Run the development server:
```bash
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Writing Text**: Click on the page area and start typing. Text appears in blue, aligned with the ruled lines.

2. **Changing Fonts**: Use the font selector in the toolbar to choose different handwriting styles.

3. **Adding Pages**: Click "Add Page" to create new pages. Use the page buttons to navigate between them.

4. **Reset**: Click "Reset" to clear all pages and start fresh.

5. **Export to PDF**: Click "Export to PDF" to download your document as a multi-page PDF.

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **dom-to-image** - For capturing DOM elements as images
- **jsPDF** - For generating PDF documents
- **Custom Fonts** - Handwriting fonts for authentic appearance

## Font Options

- **Eager** - Clean, modern handwriting
- **New French** - Elegant script
- **Arial** - Standard sans-serif (fallback)
- **Cursive** - Browser default cursive

## Browser Support

Works in all modern browsers that support ES6+ features.

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes and commit: `git commit -am 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Font files from Tepid Monkey Fonts
- Inspired by traditional notebook writing
- Built with modern web technologies for a nostalgic experience
