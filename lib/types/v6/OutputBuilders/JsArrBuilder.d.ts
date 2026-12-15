export default class OutputBuilder {
    constructor(options: any);
    options: {
        nameFor: {
            text: string;
            comment: string;
            cdata: string;
        };
        piTag: boolean;
        declaration: boolean;
        tags: {
            valueParsers: any[];
        };
        attributes: {
            prefix: string;
            suffix: string;
            groupBy: string;
            valueParsers: any[];
        };
        dataType: {};
    };
    registeredParsers: {
        trim: import("../valueParsers/trim.js").default;
        boolean: import("../valueParsers/booleanParser.js").default;
        number: import("../valueParsers/number.js").default;
        currency: import("../valueParsers/currency.js").default;
    };
    registerValueParser(name: any, parserInstance: any): void;
    getInstance(parserOptions: any): JsArrBuilder;
}
declare class JsArrBuilder extends BaseOutputBuilder {
    constructor(parserOptions: any, options: any, registeredParsers: any);
    tagsStack: any[];
    parserOptions: any;
    options: any;
    registeredParsers: any;
    root: Node;
    currentNode: Node;
    addTag(tag: any): void;
    /**
     * Check if the node should be added by checking user's preference
     * @param {Node} node
     * @returns boolean: true if the node should not be added
     */
    closeTag(): void;
    _addChild(key: any, val: any): void;
    /**
     * Add text value child node
     * @param {string} text
     */
    addValue(text: string): void;
    addPi(name: any): void;
    getOutput(): any;
}
import BaseOutputBuilder from './BaseOutputBuilder.js';
declare class Node {
    constructor(tagname: any, attributes: any);
    tagname: any;
    child: any[];
    ":@": any;
}
export {};
