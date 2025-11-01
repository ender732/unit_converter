# 🔄 Unit Converter - Distance

A secure, OWASP-compliant distance unit converter for converting between kilometers and miles.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Security](https://img.shields.io/badge/OWASP-compliant-brightgreen)

## ✨ Features

- 🔒 **OWASP Top 10 Compliant** - Built with security best practices
- 🎯 **Accurate Conversions** - Uses precise conversion factors
- ♿ **Accessible** - WCAG 2.1 compliant with ARIA labels
- ⌨️ **Keyboard Shortcuts** - Power user friendly
- 📱 **Responsive Design** - Works on all devices
- 🎨 **Modern UI** - Clean, professional interface with Tailwind CSS
- 🚀 **High Performance** - Debounced input, optimized rendering
- 📦 **Zero Dependencies** - Vanilla JavaScript modules

## 🚀 Quick Start

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Python 3 (for local development server) or any static file server

### Installation

1. Clone or download this repository
2. Navigate to the project directory

```bash
cd unit-converter
```

3. Start a local development server

```bash
# Using Python 3
python3 -m http.server 8000

# Or using npm
npm start
```

4. Open your browser and visit:
```
http://localhost:8000
```

## 📁 Project Structure

```
unit-converter/
├── index.html                    # Main HTML entry point
├── README.md                     # This file
├── package.json                  # NPM configuration
├── .gitignore                   # Git ignore rules
├── assets/
│   ├── css/
│   │   └── styles.css           # Custom styles
│   ├── js/
│   │   ├── app.js              # Main application entry
│   │   ├── modules/
│   │   │   ├── converter.js    # Conversion logic
│   │   │   ├── validator.js    # Input validation
│   │   │   ├── ui.js          # UI updates
│   │   │   └── utils.js       # Helper functions
│   │   └── config/
│   │       └── constants.js    # Configuration constants
│   └── images/                  # Images/icons
├── docs/
│   └── security.md             # Security documentation
└── tests/                       # Unit tests (future)
    └── converter.test.js
```

## 🎯 Usage

### Basic Conversion

1. Enter a numeric value in the input field
2. Select conversion direction (KM → MI or MI → KM)
3. See the result instantly displayed

### Keyboard Shortcuts

- `Alt + K` - Switch to Kilometers to Miles
- `Alt + M` - Switch to Miles to Kilometers
- `Alt + R` - Reset to default values

### Features

- **Real-time Conversion**: Results update as you type
- **Copy Result**: Click "Copy Result" to copy to clipboard
- **Reset**: Click "Reset" to return to default values
- **Validation**: Automatic input validation and error messages

## 🔒 Security Features

This application follows **OWASP Top 10 2021** security guidelines:

✅ **A03:2021 – Injection Prevention**
- Input sanitization and validation
- Whitelist-based conversion type validation
- Strict type checking

✅ **A03:2021 – XSS Prevention**
- Uses `textContent` instead of `innerHTML`
- Safe DOM manipulation only
- Content Security Policy (CSP) headers

✅ **A05:2021 – Security Misconfiguration**
- Security headers implemented (CSP, X-Frame-Options, etc.)
- No sensitive data exposure
- Secure defaults

✅ **A04:2021 – Insecure Design**
- Defense in depth
- Rate limiting on input
- Multiple validation layers

See [docs/security.md](docs/security.md) for detailed security documentation.

## 🧪 Testing

```bash
# Run tests (when implemented)
npm test

# Run linter (when implemented)
npm run lint
```

## 🛠️ Development

### Module Structure

The application uses ES6 modules for better organization:

- **app.js** - Main application controller
- **converter.js** - Pure conversion logic
- **validator.js** - Input validation functions
- **ui.js** - DOM manipulation and UI updates
- **utils.js** - Utility helper functions
- **constants.js** - Configuration and constants

### Adding New Conversions

To add new unit conversions:

1. Add conversion factors to `config/constants.js`
2. Add conversion functions to `modules/converter.js`
3. Update UI as needed in HTML and CSS
4. Update validation rules if necessary

## 📊 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

Requires support for:
- ES6 Modules
- CSS Custom Properties
- Clipboard API (for copy feature)

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

**Your Name**

- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

## 🙏 Acknowledgments

- Tailwind CSS for styling framework
- OWASP for security guidelines
- MDN Web Docs for web standards reference

## 📈 Roadmap

- [ ] Add more unit conversions (temperature, weight, volume)
- [ ] Implement unit tests
- [ ] Add dark mode
- [ ] PWA support
- [ ] Offline functionality
- [ ] Conversion history
- [ ] Multi-language support

## 🐛 Known Issues

None currently. Please report issues on the [GitHub Issues](https://github.com/yourusername/unit-converter/issues) page.

## 📞 Support

For support, please open an issue on GitHub or contact the author.

---

**Made with ❤️ and secure coding practices**
