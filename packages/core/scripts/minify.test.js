/**
 * @jest-environment node
 */
const path = require('node:path');
const postcss = require('postcss');
const postcssConfig = require('../postcss.config');

/**
 * Builds a stylesheet the same way as the *.min.css files in lib are built.
 */
const buildMinified = async (file) => {
  const { syntax, plugins } = postcssConfig({ env: 'minify' });
  const result = await postcss(plugins.filter(Boolean)).process('', { from: file, syntax });
  return result.root;
};

/**
 * The animation shorthand resets animation-range and animation-timeline. If a minifier moves the
 * shorthand after them, the animation falls back to the document timeline.
 */
const findLonghandsResetByShorthand = (root) => {
  const problems = [];
  root.walkRules((rule) => {
    const props = rule.nodes.filter((node) => node.type === 'decl').map((decl) => decl.prop);
    props.forEach((prop, index) => {
      if (/^animation-(range|timeline)/.test(prop) && props.slice(index + 1).includes('animation')) {
        problems.push(`${rule.selector}: ${prop} is reset by a later animation shorthand`);
      }
    });
  });
  return problems;
};

describe('Minified CSS', () => {
  it('keeps the scroll timeline of the table scroll shadows', async () => {
    const root = await buildMinified(path.resolve(__dirname, '../src/components/table/table.scss'));
    expect(root.toString()).toContain('animation-timeline:scroll(nearest inline)');
    expect(findLonghandsResetByShorthand(root)).toEqual([]);
  });
});
