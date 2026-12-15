/**
 * find paired tag for a stop node
 * @param {string} xmlDoc
 * @param {string} tagName
 * @param {number} i : start index
 */
export function readStopNode(xmlDoc: string, tagName: string, i: number): {
    tagContent: string;
    i: any;
};
/**
 * Read closing tag name
 * @param {Source} source
 * @returns tag name
 */
export function readClosingTagName(source: Source): string;
/**
 * Read XML tag and build attributes map
 * This function can be used to read normal tag, pi tag.
 * This function can't be used to read comment, CDATA, DOCTYPE.
 * Eg <tag attr = ' some"' attr= ">" bool>
 * @param {string} xmlDoc
 * @param {number} startIndex starting index
 * @returns tag expression includes tag name & attribute string
 */
export function readTagExp(parser: any): {
    tagName: string;
    selfClosing: boolean;
};
export function readPiExp(parser: any): {
    tagName: string;
    selfClosing: boolean;
};
