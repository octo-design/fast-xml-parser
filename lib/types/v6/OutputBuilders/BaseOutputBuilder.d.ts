export default class BaseOutputBuilder {
    addAttribute(name: any, value: any): void;
    /**
     * parse value by chain of parsers
     * @param {string} val
     * @returns {any} parsed value if matching parser found
     */
    parseValue: (val: string, valParsers: any) => any;
    /**
     * To add a nested empty tag.
     * @param {string} key
     * @param {any} val
     */
    _addChild(key: string, val: any): void;
    /**
     * skip the comment if property is not set
     */
    addComment(text: any): void;
    addCdata(text: any): void;
    addRawValue: (text: any) => any;
    addDeclaration(): void;
    attributes: {};
}
