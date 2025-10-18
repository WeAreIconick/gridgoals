# Grid Goals WordPress Plugin

A modern WordPress plugin that provides a Query Loop block variation with uniform-height cards and dynamic excerpt truncation.

## Features

- **Query Loop Variation**: Extends the core Query Loop block with custom styling
- **Uniform Height Cards**: Cards automatically adjust to maintain consistent heights
- **Dynamic Excerpt Truncation**: Excerpts adjust based on card content to maintain visual balance
- **Responsive Design**: Fully responsive grid layout that adapts to different screen sizes
- **Modern CSS**: Uses CSS Grid and modern CSS features for optimal performance
- **WordPress Interactivity API**: Leverages WordPress's modern JavaScript framework
- **Security Focused**: Implements proper sanitization, validation, and rate limiting

## Installation

1. Upload the plugin files to `/wp-content/plugins/grid-goals/` directory
2. Activate the plugin through the 'Plugins' screen in WordPress
3. The Grid Goals variation will appear in the Query Loop block variations

## Usage

1. Add a Query Loop block to your page/post
2. Look for the "Grid Goals" variation in the block variations
3. Select the Grid Goals variation
4. Configure the settings in the block inspector:
   - **Excerpt Behavior**: Choose between dynamic or fixed excerpt length
   - **Card Height**: Set to uniform or auto height
   - **Grid Gap**: Adjust spacing between cards
   - **Columns**: Set number of columns (responsive)
   - **Minimum Card Width**: Set minimum width before wrapping

## Security Features

- **Input Sanitization**: All user inputs are properly sanitized
- **Output Escaping**: All outputs are properly escaped
- **Rate Limiting**: REST API endpoints include rate limiting (60 requests/minute)
- **Permission Checks**: Proper permission callbacks for all endpoints
- **Data Validation**: Comprehensive validation of all parameters

## Technical Details

- **WordPress Version**: Requires WordPress 6.3+
- **PHP Version**: Requires PHP 7.4+
- **Block API**: Uses WordPress Block API v3
- **Interactivity**: Uses WordPress Interactivity API for frontend functionality
- **Build System**: Uses @wordpress/scripts for building assets

## Recent Fixes Applied

1. **Fixed Block Registration**: Properly registered block assets and render callbacks
2. **Security Improvements**: Added proper permission callbacks and rate limiting
3. **Query Context Handling**: Improved handling of Query Loop context
4. **Input Validation**: Enhanced validation and sanitization
5. **Error Handling**: Better error handling and user feedback

## Development

To build the plugin assets:

```bash
npm install
npm run build
```

To start development mode:

```bash
npm run start
```

## Support

For issues or questions, please check the plugin documentation or create an issue in the repository.
