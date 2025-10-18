=== Grid Goals ===
Contributors: your-username
Tags: blocks, gutenberg, query loop, grid, posts, uniform height, dynamic excerpts
Requires at least: 6.3
Tested up to: 6.5
Requires PHP: 7.4
Stable tag: 1.0.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Ultra-modern Query Loop block variation with uniform-height cards and dynamic excerpt truncation using WordPress Block API v3.

== Description ==

Grid Goals is a cutting-edge WordPress plugin that extends the core Query Loop block with a powerful variation featuring uniform-height cards and intelligent dynamic excerpt truncation. Built using the latest WordPress Block API v3, it provides a seamless, performant, and accessible way to display posts in beautiful grid layouts.

= Key Features =

* **Uniform-Height Cards**: All cards in each row automatically match the height of the tallest card
* **Dynamic Excerpt Truncation**: Excerpts intelligently adjust to fill available space in each card
* **Ultra-Modern Architecture**: Built with WordPress Block API v3, REST API, and Interactivity API
* **Responsive Design**: Automatic responsive breakpoints with customizable column counts
* **Performance Optimized**: Uses CSS Grid, ResizeObserver, and efficient JavaScript algorithms
* **Accessibility First**: WCAG 2.1 AA compliant with proper ARIA labels and keyboard navigation
* **Customizable**: Extensive controls for columns, gaps, excerpt behavior, and styling
* **Server-Side Rendering**: Fast initial page loads with PHP rendering
* **REST API Integration**: Custom endpoints for flexible post queries

= Technical Highlights =

* Block API v3 with block.json metadata
* CSS Grid with `grid-auto-rows: 1fr` for equal heights
* ResizeObserver for efficient resize detection
* Binary search algorithm for optimal text truncation
* Debounced resize events (150ms)
* Intersection Observer for lazy loading
* Mutation Observer for dynamic content updates

= Browser Support =

* CSS Grid: 96%+ browser support
* ResizeObserver: 96%+ browser support
* Flexbox: 99%+ browser support
* Modern JavaScript features with graceful degradation

== Installation ==

1. Upload the plugin files to the `/wp-content/plugins/grid-goals` directory, or install the plugin through the WordPress plugins screen directly.
2. Activate the plugin through the 'Plugins' screen in WordPress.
3. Use the plugin by adding a Query Loop block and selecting the "Grid Goals" variation from the block inserter.

== Frequently Asked Questions ==

= How do I use Grid Goals? =

1. Add a Query Loop block to your page or post
2. In the block inserter, look for "Grid Goals" variation
3. Select the variation to create a uniform-height grid
4. Use the block settings to customize columns, gaps, and excerpt behavior

= What's the difference between fixed and dynamic excerpt behavior? =

* **Fixed**: Excerpts maintain a consistent number of lines across all cards
* **Dynamic**: Excerpts automatically adjust length to make all cards the same height

= How many columns can I have? =

You can set anywhere from 1 to 6 columns. The plugin automatically handles responsive breakpoints:
* Mobile: 1 column
* Tablet: 2 columns  
* Desktop: Your chosen column count

= Does it work with custom post types? =

Yes! Grid Goals works with any post type that the Query Loop block supports, including custom post types.

= Is it compatible with page builders? =

Grid Goals is built as a native WordPress block, so it works with any theme or page builder that supports the block editor.

= How does the performance compare to other solutions? =

Grid Goals uses modern web technologies for optimal performance:
* CSS Grid for layout (no JavaScript required for basic functionality)
* ResizeObserver for efficient resize detection
* Debounced events to prevent performance issues
* Binary search for fast text truncation (O(log n) complexity)

== Screenshots ==

1. Grid Goals block variation in the block inserter
2. Customizable settings panel with column, gap, and excerpt controls
3. Uniform-height grid displaying blog posts
4. Responsive design on mobile devices
5. Dynamic excerpt truncation in action

== Changelog ==

= 1.0.0 =
* Initial release
* Block API v3 implementation
* Uniform-height cards with CSS Grid
* Dynamic excerpt truncation with binary search
* Custom REST API endpoints
* Server-side rendering
* Responsive design with automatic breakpoints
* Accessibility features and ARIA labels
* Performance optimizations with ResizeObserver
* Multiple block variations (2-col, 4-col, fixed excerpt)
* Custom inspector controls
* Lazy loading support
* Dark mode support
* Print styles

== Upgrade Notice ==

= 1.0.0 =
Initial release of Grid Goals with full Block API v3 support.

== Development ==

= Building the Plugin =

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Start development mode
npm start

# Lint JavaScript
npm run lint:js

# Format code
npm run format
```

= File Structure =

```
grid-goals/
├── grid-goals.php              # Main plugin file
├── package.json                # Build configuration
├── readme.txt                  # WordPress readme
├── src/
│   ├── block.json             # Block metadata (API v3)
│   ├── index.js               # Entry point
│   ├── variation.js           # Block variation
│   ├── view.js                # Frontend interactivity
│   ├── style.scss             # Styles
│   └── editor.scss            # Editor styles
├── includes/
│   ├── class-rest-api.php     # REST API
│   └── render.php             # Server-side rendering
└── build/                     # Generated files
```

= Contributing =

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

== Support ==

For support, feature requests, or bug reports, please visit the [GitHub repository](https://github.com/your-username/grid-goals).

== Privacy Policy ==

Grid Goals does not collect, store, or transmit any personal data. It only processes data that WordPress already handles through standard post queries and block rendering.

