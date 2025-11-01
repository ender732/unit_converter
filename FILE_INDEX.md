# 📑 File Index - Quick Reference

Click on any file below to view it in VSCode!

## 🌐 Main Entry Point

| File | Purpose | Open Command |
|------|---------|--------------|
| [index.html](./index.html) | Main HTML page - Start here! | Click to view |

## 🎨 Styles

| File | Purpose | Open Command |
|------|---------|--------------|
| [assets/css/styles.css](./assets/css/styles.css) | Custom CSS styling | Click to view |

## 💻 JavaScript - Main Application

| File | Purpose | Lines | Open Command |
|------|---------|-------|--------------|
| [assets/js/app.js](./assets/js/app.js) | Main application controller | ~220 | Click to view |

## ⚙️ JavaScript - Configuration

| File | Purpose | Lines | Open Command |
|------|---------|-------|--------------|
| [assets/js/config/constants.js](./assets/js/config/constants.js) | All constants & config | ~90 | Click to view |

## 🧩 JavaScript - Feature Modules

| File | Purpose | Lines | Open Command |
|------|---------|-------|--------------|
| [assets/js/modules/converter.js](./assets/js/modules/converter.js) | Unit conversion logic | ~80 | Click to view |
| [assets/js/modules/validator.js](./assets/js/modules/validator.js) | Input validation & security | ~100 | Click to view |
| [assets/js/modules/ui.js](./assets/js/modules/ui.js) | UI updates & DOM manipulation | ~150 | Click to view |
| [assets/js/modules/utils.js](./assets/js/modules/utils.js) | Helper functions & utilities | ~120 | Click to view |

## 📚 Documentation

| File | Purpose | Open Command |
|------|---------|--------------|
| [README.md](./README.md) | Full project documentation | Click to view |
| [QUICK_START.md](./QUICK_START.md) | 2-minute setup guide | Click to view |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | Technical architecture | Click to view |
| [docs/security.md](./docs/security.md) | OWASP security details | Click to view |
| [PROJECT_STRUCTURE.txt](./PROJECT_STRUCTURE.txt) | Text-based structure | Click to view |

## 🔧 Configuration

| File | Purpose | Open Command |
|------|---------|--------------|
| [package.json](./package.json) | NPM configuration | Click to view |
| [.gitignore](./.gitignore) | Git ignore rules | Click to view |

---

## 🎯 Where to Start?

### If you want to understand the structure:
1. Read [PROJECT_STRUCTURE.txt](./PROJECT_STRUCTURE.txt)
2. Read [ARCHITECTURE.md](./ARCHITECTURE.md)

### If you want to see the code:
1. Start with [index.html](./index.html) - See the HTML structure
2. Then [assets/js/app.js](./assets/js/app.js) - See the main app logic
3. Explore [assets/js/modules/](./assets/js/modules/) - See individual modules

### If you want to run it:
1. Read [QUICK_START.md](./QUICK_START.md)
2. Run: `python3 -m http.server 8000`
3. Open: http://localhost:8000

### If you want to understand security:
1. Read [docs/security.md](./docs/security.md)
2. Check [assets/js/modules/validator.js](./assets/js/modules/validator.js)

---

## 📊 File Statistics

| Category | Files | Total Size |
|----------|-------|------------|
| HTML | 1 | 6.1 KB |
| CSS | 1 | 3.7 KB |
| JavaScript | 6 | ~28 KB |
| Documentation | 5 | ~32 KB |
| Configuration | 2 | ~1.5 KB |
| **Total** | **15** | **~71 KB** |

---

## 🔍 How to Navigate in VSCode

### Explorer Panel (Left Sidebar)
```
📁 UNIT-CONVERTER
  📄 index.html                    ← Click to view
  📁 assets
    📁 css
      📄 styles.css               ← Click to view
    📁 js
      📄 app.js                   ← Click to view
      📁 config
        📄 constants.js           ← Click to view
      📁 modules
        📄 converter.js           ← Click to view
        📄 ui.js                  ← Click to view
        📄 utils.js               ← Click to view
        📄 validator.js           ← Click to view
```

### Quick Navigation
- **Cmd/Ctrl + P** - Quick file open
- Type filename to jump to it
- Example: Type "app.js" to open the main app

### Search Across Files
- **Cmd/Ctrl + Shift + F** - Search all files
- Search for functions, classes, etc.

---

## 🚀 Quick Commands

### View a specific file
```bash
# Open in VSCode
code ~/unit-converter/assets/js/app.js

# Or use cat to view in terminal
cat ~/unit-converter/assets/js/app.js
```

### Run the application
```bash
cd ~/unit-converter
python3 -m http.server 8000
```

### View file sizes
```bash
cd ~/unit-converter
du -sh *
```

---

**All files are ready to view! Click on any link above or use the VSCode Explorer! 📂**
