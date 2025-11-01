# 🚀 Quick Start Guide

Get the Unit Converter up and running in 2 minutes!

## Option 1: Python 3 (Recommended)

```bash
# Navigate to project directory
cd ~/Documents/GITHUB/Converter

# Start server
python3 -m http.server 8000

# Open browser
# Visit: http://localhost:8000
```

## Option 2: NPM

```bash
cd ~/Documents/GITHUB/Converter
npm start
```

## Option 3: VS Code Live Server

1. Install "Live Server" extension
2. Right-click `index.html`
3. Select "Open with Live Server"

## Option 4: Any Static Server

Use any static file server:

```bash
# Node.js http-server
npx http-server

# PHP
php -S localhost:8000

# Ruby
ruby -run -ehttpd . -p8000
```

## 🎯 Usage

1. **Enter Value**: Type a number (e.g., 100)
2. **Select Direction**: Choose KM→MI or MI→KM
3. **See Result**: Conversion happens instantly

### Keyboard Shortcuts

- `Alt + K` - Kilometers to Miles
- `Alt + M` - Miles to Kilometers
- `Alt + R` - Reset

## 📱 Features to Try

- ✨ Type as you convert - real-time updates
- 📋 Click "Copy Result" - copies to clipboard
- 🔄 Click "Reset" - returns to defaults
- ⌨️ Use keyboard shortcuts for speed

## 🔧 Troubleshooting

**Can't access localhost?**
- Make sure port 8000 is not in use
- Try a different port: `python3 -m http.server 3000`

**Conversion not working?**
- Check browser console (F12) for errors
- Ensure JavaScript is enabled
- Try refreshing the page (Ctrl+R / Cmd+R)

**Copy button not working?**
- Requires HTTPS or localhost
- Check browser clipboard permissions

## 📚 Next Steps

- Read [README.md](README.md) for full documentation
- Check [docs/security.md](docs/security.md) for security details
- Customize styling in [assets/css/styles.css](assets/css/styles.css)

## 💡 Tips

- Works offline after first load
- No internet connection required
- Privacy-friendly (no tracking)
- Mobile responsive

---

**That's it! You're ready to convert!** 🎉
