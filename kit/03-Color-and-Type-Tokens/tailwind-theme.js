/** BiolifeX Labs · Tailwind theme extension v1.0
 *  module.exports = { theme: { extend: require('./tailwind-theme.js') } }
 */
module.exports = {
  colors: {
    biolifex: {
      'teal': '#2C645E',
      'obsidian': '#12191C',
      'deep-lab': '#0E1417',
      'helix-mint': '#5FB3A3',
      'vial-teal': '#3F8A7E',
      'clinical-white': '#F6F8F7',
      'frost': '#E3ECEA',
      'steel': '#5B6676',
      line: '#DCE5E3',
    },
  },
  fontFamily: {
    sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
    mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
  },
  letterSpacing: { display: '-0.04em', heading: '-0.025em', label: '0.2em' },
  borderRadius: { sm: '6px', md: '12px', lg: '20px', pill: '999px' },
};
