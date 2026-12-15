export default class OutputBuilder {
    constructor(builderOptions: any);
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
    getInstance(parserOptions: any): JsObjBuilder;
}
declare class JsObjBuilder extends BaseOutputBuilder {
    constructor(parserOptions: any, builderOptions: any, registeredParsers: any);
    tagsStack: any[];
    parserOptions: any;
    options: any;
    registeredParsers: any;
    root: {};
    parent: {};
    tagName: string;
    value: {};
    textValue: string;
    addTag(tag: any): void;
    /**
     * Check if the node should be added by checking user's preference
     * @param {Node} node
     * @returns boolean: true if the node should not be added
     */
    closeTag(): void;
    _addChild(key: any, val: any): void;
    _addChildTo(key: any, val: any, node: any): any;
    /**
     * Add text value child node
     * @param {string} text
     */
    addValue(text: string): void;
    addPi(name: any): void;
    getOutput(): {};
}
import BaseOutputBuilder from './BaseOutputBuilder.js';
export {};
