# 🏗️ Architecture Documentation

## Overview

The Unit Converter follows a modular, separation-of-concerns architecture with clear boundaries between layers.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        User Interface                        │
│                        (index.html)                          │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                     Presentation Layer                       │
│                   (assets/css/styles.css)                   │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                   Application Controller                     │
│                     (assets/js/app.js)                      │
│                                                               │
│  • ConverterApp class (main controller)                     │
│  • Event handling & coordination                             │
│  • State management                                          │
└──────┬────────────┬────────────┬─────────────┬─────────────┘
       │            │            │             │
       ▼            ▼            ▼             ▼
┌──────────┐ ┌──────────┐ ┌──────────┐ ┌─────────────┐
│   UI     │ │Converter │ │Validator │ │   Utils     │
│ Module   │ │  Module  │ │  Module  │ │   Module    │
└──────────┘ └──────────┘ └──────────┘ └─────────────┘
│            │            │             │
│            │            │             │
▼            ▼            ▼             ▼
┌───────────────────────────────────────────────────┐
│              Configuration Layer                   │
│           (assets/js/config/constants.js)         │
│                                                    │
│  • Conversion factors                             │
│  • Validation rules                               │
│  • UI configuration                               │
│  • Error messages                                 │
└───────────────────────────────────────────────────┘
```

## Module Dependencies

```
app.js
  ├── ui.js
  │   ├── utils.js
  │   ├── validator.js
  │   └── constants.js
  ├── converter.js
  │   ├── validator.js
  │   └── constants.js
  ├── validator.js
  │   └── constants.js
  └── constants.js
```

## Layer Descriptions

### 1. Presentation Layer

**Location**: `index.html`, `assets/css/styles.css`

**Responsibilities**:
- HTML structure
- Visual styling
- Accessibility features
- Security headers

**Key Features**:
- Semantic HTML5
- ARIA labels
- Responsive design
- CSP headers

---

### 2. Application Layer

**Location**: `assets/js/app.js`

**Responsibilities**:
- Application initialization
- Event coordination
- State management
- Component orchestration

**Key Classes**:
```javascript
class ConverterApp {
    init()                    // Initialize app
    cacheElements()           // Cache DOM references
    performConversion()       // Main conversion logic
    attachEventListeners()    // Setup event handlers
    handleKeyboardShortcut()  // Keyboard navigation
}
```

---

### 3. Business Logic Layer

#### Converter Module

**Location**: `assets/js/modules/converter.js`

**Responsibilities**:
- Pure conversion calculations
- Unit conversion logic
- Mathematical operations

**Key Functions**:
```javascript
convert(value, type)         // Main conversion function
kilometersToMiles(km)       // KM to MI conversion
milesToKilometers(mi)       // MI to KM conversion
```

**Design Pattern**: Pure functions (no side effects)

---

#### Validator Module

**Location**: `assets/js/modules/validator.js`

**Responsibilities**:
- Input validation
- Data sanitization
- Type checking
- Security validation

**Key Functions**:
```javascript
validateNumericInput(value)  // Validate & sanitize numbers
validateConversionType()     // Whitelist validation
sanitizeText(text)          // XSS prevention
```

**Security Focus**: OWASP-compliant validation

---

#### UI Module

**Location**: `assets/js/modules/ui.js`

**Responsibilities**:
- DOM manipulation
- UI updates
- User feedback
- Visual state management

**Key Functions**:
```javascript
safeSetText()               // XSS-safe text setting
updateOutput()              // Update result display
displayError()              // Show error messages
handleCopyToClipboard()     // Clipboard operations
```

**Security**: Never uses `innerHTML`

---

#### Utils Module

**Location**: `assets/js/modules/utils.js`

**Responsibilities**:
- Helper functions
- Common utilities
- Performance optimization
- Browser API wrappers

**Key Functions**:
```javascript
formatNumber()              // Number formatting
debounce()                  // Event throttling
copyToClipboard()          // Clipboard API wrapper
```

---

### 4. Configuration Layer

**Location**: `assets/js/config/constants.js`

**Responsibilities**:
- Application constants
- Configuration values
- Error messages
- Conversion factors

**Key Exports**:
```javascript
CONVERSION_FACTORS          // Exact conversion values
LIMITS                      // Input validation limits
CONVERSION_TYPES           // Allowed conversion types
ERROR_MESSAGES             // User-facing messages
```

**Design**: All frozen with `Object.freeze()`

---

## Data Flow

### Conversion Flow

```
1. User Input
   ↓
2. Event Handler (app.js)
   ↓
3. Debounce (50ms delay)
   ↓
4. Get Input Value (ui.js)
   ↓
5. Validate Input (validator.js)
   ├── Invalid → Display Error (ui.js)
   └── Valid ↓
6. Perform Conversion (converter.js)
   ↓
7. Format Result (utils.js)
   ↓
8. Update UI (ui.js)
   ↓
9. Display to User
```

### Copy to Clipboard Flow

```
1. User Clicks Copy Button
   ↓
2. Event Handler (app.js)
   ↓
3. Get Output Text (ui.js)
   ↓
4. Check Clipboard API (utils.js)
   ├── Not Available → Show Error
   └── Available ↓
5. Copy to Clipboard (utils.js)
   ↓
6. Show Success Feedback (ui.js)
   ↓
7. Reset Button State (2s delay)
```

---

## Design Patterns

### 1. Module Pattern
- ES6 modules for encapsulation
- Clear public/private boundaries
- Dependency injection

### 2. Separation of Concerns
- UI logic separate from business logic
- Validation separate from conversion
- Configuration separate from code

### 3. Pure Functions
- Converter functions are pure
- No side effects in calculations
- Predictable, testable code

### 4. Defense in Depth
- Multiple validation layers
- Sanitization at boundaries
- Fail-safe defaults

### 5. Factory Pattern
- ConverterApp class as factory
- Centralized initialization
- Encapsulated state

---

## Security Architecture

### Input Validation Pipeline

```
Raw Input
   ↓
Type Check (Number)
   ↓
Range Check (0 - MAX)
   ↓
Sanitization
   ↓
Whitelist Validation
   ↓
Safe Processing
```

### XSS Prevention Layers

1. **Input Layer**: Type validation
2. **Processing Layer**: No HTML generation
3. **Output Layer**: `textContent` only
4. **Header Layer**: CSP policy

---

## Performance Optimizations

### 1. DOM Caching
```javascript
// Cache elements on init, not on every use
cacheElements() {
    this.elements = {
        inputValue: getElementById('input-value'),
        // ...
    };
}
```

### 2. Event Debouncing
```javascript
// Prevent excessive calculations
throttledConvert() {
    clearTimeout(this.convertTimeout);
    this.convertTimeout = setTimeout(
        () => this.performConversion(),
        50
    );
}
```

### 3. Pure Functions
- No unnecessary recalculations
- Memoization-ready
- Easy to optimize

---

## Testing Strategy

### Unit Tests (Future)

```javascript
// converter.test.js
describe('Converter', () => {
    test('converts km to miles', () => {
        expect(convert(10, 'km_to_mi')).toBe(6.21371192);
    });
});
```

### Integration Tests (Future)

```javascript
// app.test.js
describe('ConverterApp', () => {
    test('updates UI on input', () => {
        // Test event flow
    });
});
```

---

## Extension Points

### Adding New Units

1. Update `constants.js`:
   ```javascript
   CONVERSION_FACTORS: {
       // Add new factors
   }
   ```

2. Update `converter.js`:
   ```javascript
   export function newConversion(value) {
       // Add conversion logic
   }
   ```

3. Update `index.html`:
   - Add UI elements
   - Add radio buttons

### Adding Features

1. **History**: Add state management in app.js
2. **Favorites**: Extend localStorage usage
3. **Themes**: Add theme toggle in ui.js
4. **PWA**: Add service worker

---

## Deployment Architecture

### Development

```
Local Filesystem
    ↓
Python HTTP Server (port 8000)
    ↓
Browser (localhost:8000)
```

### Production (Recommended)

```
Git Repository
    ↓
CI/CD Pipeline (GitHub Actions)
    ↓
Build Process (minification, SRI)
    ↓
CDN / Static Host (Netlify, Vercel, S3)
    ↓
HTTPS → Browser
```

---

## File Size Budget

| File | Size | Notes |
|------|------|-------|
| index.html | ~5 KB | Gzipped: ~2 KB |
| styles.css | ~3 KB | Gzipped: ~1 KB |
| app.js | ~4 KB | Gzipped: ~1.5 KB |
| modules/*.js | ~10 KB total | Gzipped: ~3 KB |
| **Total** | **~22 KB** | **~7.5 KB gzipped** |

Extremely lightweight! Loads in <1s on 3G.

---

## Browser Compatibility

### Required Features

- ✅ ES6 Modules
- ✅ `const` / `let`
- ✅ Arrow functions
- ✅ Template literals
- ✅ `async` / `await`
- ✅ CSS Custom Properties
- ✅ Flexbox
- ✅ Clipboard API (for copy feature)

### Fallbacks

- Clipboard API: Graceful degradation with error message
- CSS Grid: Falls back to Flexbox
- Custom Properties: Fallback values provided

---

## Development Workflow

1. **Local Development**
   ```bash
   python3 -m http.server 8000
   ```

2. **Make Changes**
   - Edit files in `assets/`
   - Browser auto-refreshes

3. **Test**
   - Manual testing
   - Check console for errors

4. **Commit**
   ```bash
   git add .
   git commit -m "feat: description"
   ```

5. **Deploy**
   - Push to GitHub
   - Auto-deploy via CI/CD

---

## Future Enhancements

### Planned Features

- [ ] Unit tests (Jest)
- [ ] E2E tests (Playwright)
- [ ] Dark mode
- [ ] More unit types
- [ ] PWA support
- [ ] i18n (internationalization)

### Architecture Changes

- [ ] State management library (optional)
- [ ] Build process (Vite/Webpack)
- [ ] TypeScript migration
- [ ] Component-based architecture

---

## Conclusion

This architecture provides:
- ✅ **Scalability**: Easy to add features
- ✅ **Maintainability**: Clear separation of concerns
- ✅ **Security**: OWASP-compliant
- ✅ **Performance**: Lightweight and fast
- ✅ **Testability**: Pure functions, clear boundaries

**Last Updated**: 2025-11-01
