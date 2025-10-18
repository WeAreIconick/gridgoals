/**
 * Grid Goals Post Template Variation with Controls
 *
 * Registers a block variation for the core/post-template block with uniform-height cards and backend controls.
 *
 * @package GridGoals
 * @since 1.0.0
 */

import { registerBlockVariation } from '@wordpress/blocks';
import { addFilter } from '@wordpress/hooks';
import { InspectorControls } from '@wordpress/block-editor';
import { PanelBody, RangeControl, SelectControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

/**
 * Custom grid icon for the block variation
 */
const GridIcon = () => (
    <svg
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        fill="currentColor"
    >
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-8 14H5v-6h6v6zm0-8H5V5h6v4zm8 8h-6v-6h6v6zm0-8h-6V5h6v4z"/>
    </svg>
);

/**
 * Register the Uniform Height Post Template variation
 */
registerBlockVariation('core/post-template', {
    name: 'uniform-height',
    title: __('Uniform Height', 'grid-goals'),
    description: __('Post Template with uniform-height cards. Excerpt areas adjust to fit.', 'grid-goals'),
    icon: GridIcon,
    keywords: [
        __('uniform', 'grid-goals'),
        __('height', 'grid-goals'),
        __('cards', 'grid-goals'),
    ],
    attributes: {
        className: 'uniform-height-template',
        gap: {
            type: 'string',
            default: '2rem',
        },
    },
    innerBlocks: [
        [
            'core/post-featured-image',
            {
                isLink: true,
                aspectRatio: '16/9',
            },
        ],
        [
            'core/post-title',
            {
                level: 3,
                isLink: true,
            },
        ],
        [
            'core/post-excerpt',
            {
                moreText: '',
                excerptLength: 20,
            },
        ],
        [
            'core/post-date',
            {
                format: 'M j, Y',
            },
        ],
        [
            'core/post-author',
        ],
        [
            'core/post-terms',
            {
                term: 'category',
            },
        ],
    ],
    scope: ['inserter', 'transform'],
    isActive: (blockAttributes) => {
        return blockAttributes.className && blockAttributes.className.includes('uniform-height-template');
    },
});

/**
 * Add inspector controls to Post Template blocks with uniform-height-template class
 */
addFilter(
    'editor.BlockEdit',
    'grid-goals/post-template-controls',
    (BlockEdit) => {
        return (props) => {
            const { attributes, setAttributes, name } = props;
            
            // Only add controls to post-template blocks with our class
            if (name === 'core/post-template' && 
                attributes.className && 
                attributes.className.includes('uniform-height-template')) {
                
                const { gap = '2rem' } = attributes;
                
                return (
                    <>
                        <InspectorControls>
                            <PanelBody title={__('Grid Goals Layout', 'grid-goals')}>
                                <SelectControl
                                    label={__('Gap Between Cards', 'grid-goals')}
                                    value={gap}
                                    onChange={(value) => setAttributes({ gap: value })}
                                    options={[
                                        { label: __('Small (1rem)', 'grid-goals'), value: '1rem' },
                                        { label: __('Medium (2rem)', 'grid-goals'), value: '2rem' },
                                        { label: __('Large (3rem)', 'grid-goals'), value: '3rem' },
                                    ]}
                                />
                            </PanelBody>
                        </InspectorControls>
                        <BlockEdit {...props} />
                    </>
                );
            }
            
            return <BlockEdit {...props} />;
        };
    }
);