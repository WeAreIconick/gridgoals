/**
 * Grid Goals Plugin Entry Point
 *
 * Main entry point that registers the block variation and imports all necessary modules.
 *
 * @package GridGoals
 * @since 1.0.0
 */

/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';

/**
 * Import block variation
 */
import './variation.js';

/**
 * Import styles
 */
import './style.scss';
import './editor.scss';