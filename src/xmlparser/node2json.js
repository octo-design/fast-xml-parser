'use strict';

import XmlNode from './xmlNode.js';
// import { Matcher } from 'path-expression-matcher';

const METADATA_SYMBOL = XmlNode.getMetaDataSymbol();

// /**
//  * Helper function to strip attribute prefix from attribute map
//  * @param {object} attrs - Attributes with prefix (e.g., {"@_class": "code"})
//  * @param {string} prefix - Attribute prefix to remove (e.g., "@_")
//  * @returns {object} Attributes without prefix (e.g., {"class": "code"})
//  */
// function stripAttributePrefix(attrs, prefix) {
//   if (!attrs || typeof attrs !== 'object') return {};
//   if (!prefix) return attrs;

//   const rawAttrs = {};
//   for (const key in attrs) {
//     if (key.startsWith(prefix)) {
//       const rawName = key.substring(prefix.length);
//       rawAttrs[rawName] = attrs[key];
//     } else {
//       // Attribute without prefix (shouldn't normally happen, but be safe)
//       rawAttrs[key] = attrs[key];
//     }
//   }
//   return rawAttrs;
// }

/**
 * 
 * @param {array} node 
 * @param {any} options 
 * @param {Matcher} matcher - Path matcher instance
 * @returns 
 */
export default function prettify(node, options, matcher, readonlyMatcher) {
  return {
    type: 'document',
    children: convertChildren(node, options)
  };

  // return compress(node, options, matcher, readonlyMatcher);
}

/**
 * Converts an ordered list of XML nodes.
 *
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
      children.push({
        type: 'text',
        value
      });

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

    const attributes = convertAttributes(node['a'], options);

    // Processing instructions, e.g. <?xml version="1.0"?>
    if (name.startsWith('?')) {
      children.push({
        type: 'processing-instruction',
        name: name.substring(1),
        attributes,
        children: convertChildren(value, options)
      });

      continue;
    }

    const element = {
      type: 'element',
      name,
      attributes,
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
 * Converts the XML attribute map.
 *
 * @param {object} attributes
 * @param {object} options
 * @returns {object}
 */
function convertAttributes(attributes, options) {
  const result = {};

  if (!attributes) return result;

  for (const key of Object.keys(attributes)) {
    const name = key.startsWith(options.attributeNamePrefix)
      ? key.substring(options.attributeNamePrefix.length)
      : key;

    result[name] = attributes[key];
  }

  return result;
}

/**
 * Gets the node property name, excluding attributes.
 *
 * @param {object} node
 * @returns {string|undefined}
 */
function propName(node) {
  for (const key of Object.keys(node)) {
    if (key !== 'a') return key;
  }
}

// /**
//  * @param {array} arr 
//  * @param {object} options 
//  * @param {Matcher} matcher - Path matcher instance
//  * @returns object
//  */
// function compress(arr, options, matcher, readonlyMatcher) {
//   let text;
//   const compressedObj = {}; //This is intended to be a plain object
//   for (let i = 0; i < arr.length; i++) {
//     const tagObj = arr[i];
//     const property = propName(tagObj);

//     // Push current property to matcher WITH RAW ATTRIBUTES (no prefix)
//     if (property !== undefined && property !== options.textNodeName) {
//       const rawAttrs = stripAttributePrefix(
//         tagObj[":@"] || {},
//         options.attributeNamePrefix
//       );
//       matcher.push(property, rawAttrs);
//     }

//     if (property === options.textNodeName) {
//       if (text === undefined) text = tagObj[property];
//       else text += "" + tagObj[property];
//     } else if (property === undefined) {
//       continue;
//     } else if (tagObj[property]) {

//       let val = compress(tagObj[property], options, matcher, readonlyMatcher);
//       const isLeaf = isLeafTag(val, options);

//       if (Object.keys(val).length === 0 && options.alwaysCreateTextNode) {
//         val[options.textNodeName] = "";
//       }

//       if (tagObj[":@"]) {
//         assignAttributes(val, tagObj[":@"], readonlyMatcher, options);
//       } else if (Object.keys(val).length === 1 && val[options.textNodeName] !== undefined && !options.alwaysCreateTextNode) {
//         val = val[options.textNodeName];
//       } else if (Object.keys(val).length === 0) {
//         if (options.alwaysCreateTextNode) val[options.textNodeName] = "";
//         else val = "";
//       }

//       if (tagObj[METADATA_SYMBOL] !== undefined && typeof val === "object" && val !== null) {
//         val[METADATA_SYMBOL] = tagObj[METADATA_SYMBOL]; // copy over metadata
//       }


//       if (compressedObj[property] !== undefined && Object.prototype.hasOwnProperty.call(compressedObj, property)) {
//         if (!Array.isArray(compressedObj[property])) {
//           compressedObj[property] = [compressedObj[property]];
//         }
//         compressedObj[property].push(val);
//       } else {
//         //TODO: if a node is not an array, then check if it should be an array
//         //also determine if it is a leaf node

//         // Pass jPath string or readonlyMatcher based on options.jPath setting
//         const jPathOrMatcher = options.jPath ? readonlyMatcher.toString() : readonlyMatcher;
//         if (options.isArray(property, jPathOrMatcher, isLeaf)) {
//           compressedObj[property] = [val];
//         } else {
//           compressedObj[property] = val;
//         }
//       }

//       // Pop property from matcher after processing
//       if (property !== undefined && property !== options.textNodeName) {
//         matcher.pop();
//       }
//     }

//   }
//   // if(text && text.length > 0) compressedObj[options.textNodeName] = text;
//   if (typeof text === "string") {
//     if (text.length > 0) compressedObj[options.textNodeName] = text;
//   } else if (text !== undefined) compressedObj[options.textNodeName] = text;


//   return compressedObj;
// }

// function propName(obj) {
//   const keys = Object.keys(obj);
//   for (let i = 0; i < keys.length; i++) {
//     const key = keys[i];
//     if (key !== ":@") return key;
//   }
// }

// function assignAttributes(obj, attrMap, readonlyMatcher, options) {
//   if (attrMap) {
//     const keys = Object.keys(attrMap);
//     const len = keys.length; //don't make it inline
//     for (let i = 0; i < len; i++) {
//       const atrrName = keys[i];  // This is the PREFIXED name (e.g., "@_class")

//       // Strip prefix for matcher path (for isArray callback)
//       const rawAttrName = atrrName.startsWith(options.attributeNamePrefix)
//         ? atrrName.substring(options.attributeNamePrefix.length)
//         : atrrName;

//       // For attributes, we need to create a temporary path
//       // Pass jPath string or matcher based on options.jPath setting
//       const jPathOrMatcher = options.jPath
//         ? readonlyMatcher.toString() + "." + rawAttrName
//         : readonlyMatcher;

//       if (options.isArray(atrrName, jPathOrMatcher, true, true)) {
//         obj[atrrName] = [attrMap[atrrName]];
//       } else {
//         obj[atrrName] = attrMap[atrrName];
//       }
//     }
//   }
// }

// function isLeafTag(obj, options) {
//   const { textNodeName } = options;
//   const propCount = Object.keys(obj).length;

//   if (propCount === 0) {
//     return true;
//   }

//   if (
//     propCount === 1 &&
//     (obj[textNodeName] || typeof obj[textNodeName] === "boolean" || obj[textNodeName] === 0)
//   ) {
//     return true;
//   }

//   return false;
// }