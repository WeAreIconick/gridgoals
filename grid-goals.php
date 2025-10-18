<?php
/**
 * Plugin Name: Grid Goals
 * Plugin URI: https://github.com/nick/grid-goals
 * Description: Ultra-modern Post Template block variation with uniform-height cards using WordPress Block API v3.
 * Version: 1.0.0
 * Author: iconick
 * Author URI: https://github.com/nick
 * License: GPL v2 or later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: grid-goals
 * Domain Path: /languages
 * Requires at least: 6.3
 * Tested up to: 6.5
 * Requires PHP: 7.4
 * Network: false
 *
 * @package GridGoals
 */

// Prevent direct access
defined('ABSPATH') || exit;

// Define plugin constants
define('GRID_GOALS_VERSION', '1.0.0');
define('GRID_GOALS_PLUGIN_DIR', plugin_dir_path(__FILE__));
define('GRID_GOALS_PLUGIN_URL', plugin_dir_url(__FILE__));
define('GRID_GOALS_PLUGIN_FILE', __FILE__);

// Get file modification time for cache busting
$build_dir = GRID_GOALS_PLUGIN_DIR . 'build/';
$cache_buster = file_exists($build_dir . 'index.js') ? filemtime($build_dir . 'index.js') : time();

/**
 * Main Grid Goals Plugin Class
 */
class Grid_Goals_Plugin {

    /**
     * Single instance of the class
     *
     * @var Grid_Goals_Plugin
     */
    private static $instance = null;

    /**
     * Get single instance
     *
     * @return Grid_Goals_Plugin
     */
    public static function get_instance() {
        if (null === self::$instance) {
            self::$instance = new self();
        }
        return self::$instance;
    }

    /**
     * Constructor
     */
    private function __construct() {
        add_action('init', array($this, 'init'));
    }

    /**
     * Initialize plugin
     */
    public function init() {
        // Load text domain for translations
        load_plugin_textdomain(
            'grid-goals',
            false,
            dirname(plugin_basename(__FILE__)) . '/languages'
        );

        // Register block assets
        $this->register_block_assets();
    }

    /**
     * Register block assets
     */
    private function register_block_assets() {
        global $cache_buster;
        
        // Register editor script
        wp_register_script(
            'grid-goals-editor-script',
            GRID_GOALS_PLUGIN_URL . 'build/index.js?v=' . $cache_buster,
            array('wp-blocks', 'wp-element', 'wp-block-editor', 'wp-components', 'wp-i18n', 'wp-hooks'),
            $cache_buster,
            true
        );

        // Register editor style
        wp_register_style(
            'grid-goals-editor-style',
            GRID_GOALS_PLUGIN_URL . 'build/index.css?v=' . $cache_buster,
            array('wp-edit-blocks'),
            $cache_buster
        );

        // Register frontend style
        wp_register_style(
            'grid-goals-style',
            GRID_GOALS_PLUGIN_URL . 'build/style-index.css?v=' . $cache_buster,
            array(),
            $cache_buster
        );

        // Register frontend script
        wp_register_script(
            'grid-goals-view-script',
            GRID_GOALS_PLUGIN_URL . 'build/view.js?v=' . $cache_buster,
            array(),
            $cache_buster,
            true
        );

        // Enqueue editor assets
        add_action('enqueue_block_editor_assets', array($this, 'enqueue_editor_assets'));
        
        // Enqueue frontend assets
        add_action('wp_enqueue_scripts', array($this, 'enqueue_frontend_assets'));
    }

    /**
     * Enqueue editor assets
     */
    public function enqueue_editor_assets() {
        wp_enqueue_script('grid-goals-editor-script');
        wp_enqueue_style('grid-goals-editor-style');
    }

    /**
     * Enqueue frontend assets
     */
    public function enqueue_frontend_assets() {
        wp_enqueue_style('grid-goals-style');
        wp_enqueue_script('grid-goals-view-script');
    }
}

/**
 * Initialize the plugin
 */
function grid_goals_init() {
    return Grid_Goals_Plugin::get_instance();
}

// Start the plugin
grid_goals_init();