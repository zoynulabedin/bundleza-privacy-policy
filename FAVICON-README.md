# Bundleza Favicon

## Files Created

1. **favicon.svg** - Modern SVG favicon with gradient background
   - Features the Bundleza gift box logo
   - Purple to green gradient background (#8B5CF6 to #5CB85C)
   - Scalable and works in all modern browsers

## Browser Support

The favicon has been added to `index.html` with the following tags:

```html
<!-- Favicon -->
<link rel="icon" type="image/svg+xml" href="favicon.svg" />
<link rel="alternate icon" href="favicon.ico" />
<link rel="apple-touch-icon" sizes="180x180" href="favicon.svg" />
```

### Supported Browsers

- ✅ Chrome/Edge (SVG favicon)
- ✅ Firefox (SVG favicon)
- ✅ Safari (SVG favicon)
- ✅ iOS Safari (Apple touch icon)
- ✅ Older browsers (will use favicon.ico if present)

## Optional: Creating favicon.ico

If you need a `.ico` file for older browser support, you can:

1. **Online converter**: Visit https://favicon.io/favicon-converter/

   - Upload `favicon.svg`
   - Download the generated `favicon.ico`
   - Place it in the root directory

2. **Using ImageMagick** (if installed):

   ```bash
   convert favicon.svg -resize 32x32 favicon.ico
   ```

3. **Using Node.js** (if you have a build process):
   ```bash
   npm install -g sharp-cli
   sharp -i favicon.svg -o favicon.ico resize 32 32
   ```

## Design Details

The favicon matches your Bundleza branding:

- Gift box icon (representing bundles and gifts)
- Brand colors (purple and green gradient)
- Clean, modern design
- High contrast for visibility in browser tabs
