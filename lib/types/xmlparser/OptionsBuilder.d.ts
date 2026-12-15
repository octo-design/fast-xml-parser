export namespace defaultOptions {
    export let preserveOrder: boolean;
    export let attributeNamePrefix: string;
    export let attributesGroupName: boolean;
    export let textNodeName: string;
    export let ignoreAttributes: boolean;
    export let removeNSPrefix: boolean;
    export let allowBooleanAttributes: boolean;
    export let parseTagValue: boolean;
    export let parseAttributeValue: boolean;
    export let trimValues: boolean;
    export let cdataPropName: boolean;
    export namespace numberParseOptions {
        let hex: boolean;
        let leadingZeros: boolean;
        let eNotation: boolean;
        let unicode: boolean;
    }
    export function tagValueProcessor(tagName: any, val: any): any;
    export function attributeValueProcessor(attrName: any, val: any): any;
    export let stopNodes: any[];
    export let alwaysCreateTextNode: boolean;
    export function isArray(): boolean;
    export let commentPropName: boolean;
    export let unpairedTags: any[];
    export let processEntities: boolean;
    export let htmlEntities: boolean;
    export let entityDecoder: any;
    export let ignoreDeclaration: boolean;
    export let ignorePiTags: boolean;
    export let transformTagName: boolean;
    export let transformAttributeName: boolean;
    export function updateTag(tagName: any, jPath: any, attrs: any): any;
    export let captureMetaData: boolean;
    export let maxNestedTags: number;
    export let strictReservedNames: boolean;
    export let jPath: boolean;
    export { defaultOnDangerousProperty as onDangerousProperty };
}
export function buildOptions(options: any): any;
declare function defaultOnDangerousProperty(name: any): any;
export {};
