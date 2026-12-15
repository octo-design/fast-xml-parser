export default class XmlNode {
    /** symbol used for metadata */
    static getMetaDataSymbol(): any;
    constructor(tagname: any);
    tagname: any;
    child: any[];
    a: any;
    add(key: any, val: any): void;
    addChild(node: any, startIndex: any): void;
    addStartIndex(startIndex: any): void;
    addEndIndex(endIndex: any): void;
}
