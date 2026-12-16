'use strict';

import XmlNode from './xmlNode.js';

const METADATA_SYMBOL = XmlNode.getMetaDataSymbol();

const supported_graphics = new Set(['svg']);
const supported_geometry = new Set(['path', 'polygon', 'circle', 'g']);

/**
 * Processes the documents format.
 * 
 * @param {array} node 
 * @param {any} options 
 * @param {Matcher} matcher - Path matcher instance
 * @returns 
 */
export default function prettify(node, options, matcher) {
  return convertChildren(node, options);
}

/**
 * Checks to see if the `d` path string is a compound path or just path.
 * 
 * @private
 * @param {string} d 
 * @returns {boolean}
 */
const isCompoundPath = (d) => {
  return (d?.match(/[Mm]/g)?.length ?? 0) > 1;
};

const toType = (result, name) => {
  if (name === 'svg') {
    return 'icon';
  }

  return isCompoundPath(result?.attrs?.d?.value) ? 'compound' : name?.toLocaleLowerCase()
}

/**
 * Converts an ordered list of XML nodes.
 * 
 * @private
 * @param {array} nodes
 * @param {object} options
 * @returns {array}
 */
function convertChildren(nodes, options) {
  const children = [];

  for (const node of nodes) {
    const name = propName(node);

    if (name === undefined) continue;

    const value = node[name];

    if (name === options.textNodeName) {
      children.push({ type: 'text', value });

      continue;
    }

    if (name === options.commentPropName) {
      children.push(...convertSpecialNodes(value, 'comment', options));

      continue;
    }

    if (name === options.cdataPropName) {
      children.push(...convertSpecialNodes(value, 'cdata', options));

      continue;
    }

    // const props = convertAttributes(node['a'], options);

    // Processing instructions, e.g. <?xml version="1.0"?>
    // if (name.startsWith('?')) {
    //   children.push({
    //     type: 'processing-instruction',
    //     name: name.substring(1),
    //     props,
    //     children: convertChildren(value, options)
    //   });

    //   continue;
    // }

    const result = convertAttributes(name, node['a'], options);

    const element = {
      type: toType(result, name),
      node_name: name?.toLowerCase(),
      name,
      props: result.props,
      attrs: result.attrs,
      is_graphic: supported_graphics.has(name),
      is_geometry: supported_geometry.has(name),
      children: convertChildren(value, options)
    };

    if (node[METADATA_SYMBOL] !== undefined) {
      element.metadata = node[METADATA_SYMBOL];
    }

    children.push(element);
  }

  return children;
}

/**
 * Converts comments and CDATA nodes.
 *
 * @private
 * @param {array} nodes
 * @param {string} type
 * @param {object} options
 * @returns {array}
 */
function convertSpecialNodes(nodes, type, options) {
  const result = [];

  for (const node of nodes) {
    const name = propName(node);

    if (name === options.textNodeName) {
      result.push({
        type,
        value: node[name]
      });
    }
  }

  return result;
}

/**
 * Extracts position and dimensions from an SVG viewBox attribute.
 *
 * @param {string} viewBox
 * @returns {{ x: number, y: number, width: number, height: number } | null}
 */
function getViewBoxSize(viewBox) {
  const values = String(viewBox ?? '').trim().split(/[\s,]+/).map(Number);

  if (values.length !== 4 || !values.every(Number.isFinite)) {
    return null;
  }

  return {
    x: values[0],
    y: values[1],
    width: values[2],
    height: values[3]
  };
};

/**
 * Converts the XML attribute map.
 *
 * @private
 * @param {string} name
 * @param {object} attributes
 * @returns {object}
 */
function convertAttributes(name, attributes, options) {
  const result = {};

  if (!attributes) return result;

  for (const key of Object.keys(attributes)) {
    const name = key.startsWith(options.attributeNamePrefix)
      ? key.substring(options.attributeNamePrefix.length)
      : key;

    result[name] = attributes[key];
  }

  if (name.toLowerCase() === 'svg') {
    const view = getViewBoxSize(result.attrs.viewBox.value);

    delete result.attrs;

    result.props ??= {};
    result.props.top = { value: view.y, unit: 'px' };
    result.props.left = { value: view.x, unit: 'px' };
    result.props.width = { value: view.width, unit: 'px' };
    result.props.height = { value: view.height, unit: 'px' };
  }

  return result;
}

/**
 * Gets the node property name, excluding attributes.
 *
 * @private
 * @param {object} node
 * @returns {string|undefined}
 */
function propName(node) {
  for (const key of Object.keys(node)) {
    if (key !== 'a') return key;
  }
}