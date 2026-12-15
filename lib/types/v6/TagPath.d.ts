export default class TagPath {
    constructor(pathStr: any);
    stack: TagPathNode[];
    match(tagStack: any, node: any): boolean;
}
declare class TagPathNode {
    constructor(name: any, position: any, attrName: any, attrVal: any);
    name: any;
    position: any;
    attrName: any;
    attrVal: any;
    match(node: any): boolean;
}
export {};
