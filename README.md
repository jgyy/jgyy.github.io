# Jeffrey Goh - 42 Singapore Portfolio

A distinctive, data-driven web portfolio showcasing achievements from 42 Singapore's peer-to-peer software engineering program.

**Live Site:** [jgyy.github.io](https://jgyy.github.io)

## Overview

**Current Level:** 21.10 / 21.00
**Status:** Advanced Curriculum
**Common Core:** 100% Complete
**Aspiring:** Blockchain Developer

## Features

### Design Philosophy
- **Neo-brutalist technical aesthetic** with strong typography and bold visual hierarchy
- **Data-driven visualization** inspired by developer dashboards
- **Fully responsive** design optimized for all screen sizes
- **Performance-optimized** with smooth animations and lazy loading

### Key Sections

1. **Hero Section**
   - Animated level indicator (21.10/21.00)
   - Real-time statistics counter
   - Achievement metrics display

2. **Skills Showcase**
   - 8 core skill domains with detailed descriptions
   - Categorized by expertise (Core, Specialized, Soft Skills)
   - Hover interactions with visual feedback

3. **Project Timeline**
   - 33 Common Core projects (100% complete)
   - 60+ Advanced projects (ongoing)
   - Interactive filtering (All, Passed, Bonus, In Progress, Failed)
   - Status indicators with color coding

4. **Professional Experience**
   - Government Technology Agency (6 months)
   - Aprisium Pte Ltd (6 months)
   - Journey timeline with key milestones

## Technology Stack

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, Grid, Flexbox, animations
- **Vanilla JavaScript** - No dependencies, pure performance
- **Google Fonts** - Rajdhani, Fira Code, Outfit

## Design Tokens

```css
Colors:
- Background: #0a0e14 (Primary), #151921 (Secondary)
- Success: #00ff9f (Passed projects)
- Warning: #ffb366 (In progress)
- Error: #ff6b6b (Failed - learning experiences)
- Accent: #00d9ff (Interactive elements)

Typography:
- Display: Rajdhani (Bold, geometric headers)
- Monospace: Fira Code (Data, code elements)
- Body: Outfit (Clean, readable text)
```

## Local Development

### Option 1: Simple HTTP Server (Python)
```bash
# Navigate to project directory
cd /home/jegoh/Documents/repo/jgyy.github.io/

# Python 3
python3 -m http.server 8000

# Visit http://localhost:8000
```

### Option 2: Node.js Server
```bash
# Install http-server globally
npm install -g http-server

# Run server
http-server -p 8000

# Visit http://localhost:8000
```

### Option 3: VS Code Live Server
1. Install "Live Server" extension
2. Right-click `index.html`
3. Select "Open with Live Server"

## File Structure

```
jgyy.github.io/
├── index.html      # Main HTML structure
├── style.css       # All styles and animations
├── script.js       # Interactive functionality
├── portfolio.md    # Source data (Markdown format)
└── README.md       # Documentation
```

## Performance

- **Zero external dependencies** - Pure vanilla JavaScript
- **Optimized animations** - GPU-accelerated CSS transforms
- **Lazy loading** - Intersection Observer API for scroll animations
- **Responsive images** - Minimal resource loading

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers

## Deployment

Push to GitHub and it will be live at `https://jgyy.github.io`:

```bash
# Add all files
git add .

# Commit changes
git commit -m "Update web portfolio"

# Push to GitHub
git push origin main
```

## Credits

**Student:** Jeffrey Goh Yong Yu
**Institution:** 42 Singapore
**Certification:** Koh Chye Soon, Head of 42 Singapore
**Design:** Neo-brutalist technical aesthetic
**Built with:** HTML5, CSS3, Vanilla JavaScript

## License

MIT License - See [LICENSE](LICENSE) file for details

---

**42 Singapore** • Singapore University of Technology and Design • 8 Somapah Rd, Singapore 487372
