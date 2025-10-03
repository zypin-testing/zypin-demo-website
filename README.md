# Zypin Testing Demo Website

Static website for stable, offline web automation testing.

## 🚀 Quick Start

### GitHub Pages (Recommended)
1. Push to GitHub
2. Enable Pages: Settings → Pages → Source: `main` / `root`
3. Use: `https://YOUR-USERNAME.github.io/zypin-demo-website/`

### Local
```bash
python3 -m http.server 8080
# or
npm run serve
```

## 🧪 Update Your Tests

Replace live URLs with this demo site:

```javascript
// Cucumber, Playwright, Selenium
const BASE_URL = 'https://YOUR-USERNAME.github.io/zypin-demo-website/';
```

## ✨ What's Included

- ✅ Search with `name="q"` (for Cucumber/Selenium Google search demo)
- ✅ "Get started" link + "Installation" heading (for Playwright)
- ✅ Forms: text, checkbox, radio, select, buttons
- ✅ Interactive: click, hover, dropdown
- ✅ Auth: login/logout with cookies
- ✅ Responsive: mobile, tablet, desktop viewports
- ✅ Scrolling: long content, scroll targets
- ✅ Dynamic elements you can hide for stable screenshots

## 💡 Pro Tips

**Hide dynamic content in regression tests:**
```json
{
  "actions": [
    {"type": "hide", "selector": ".timestamp"},
    {"type": "hide", "selector": "#currentTime"}
  ]
}
```

**Environment variable:**
```bash
BASE_URL=https://your-site.com npm test
```

---

MIT License
