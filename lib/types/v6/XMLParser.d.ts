export default class XMLParser {
    constructor(options: any);
    externalEntities: {};
    options: {
        preserveOrder: boolean;
        removeNSPrefix: boolean;
        stopNodes: any[];
        htmlEntities: boolean;
        tags: {
            unpaired: any[];
            nameFor: {
                cdata: boolean;
                comment: boolean;
                text: string;
            };
            separateTextProperty: boolean;
        };
        attributes: {
            ignore: boolean;
            booleanType: boolean;
            entities: boolean;
        };
        only: any[];
        hierarchy: boolean;
        skip: any[];
        select: any[];
        stop: any[];
        OutputBuilder: any;
    };
    /**
     * Parse XML data string to JS object
     * @param {string|Buffer} xmlData
     * @param {boolean|Object} validationOption
     */
    parse(xmlData: string | Buffer): any;
    /**
     * Parse XML data buffer to JS object
     * @param {string|Buffer} xmlData
     * @param {boolean|Object} validationOption
     */
    parseBytesArr(xmlData: string | Buffer): any;
    /**
     * Parse XML data stream to JS object
     * @param {fs.ReadableStream} xmlDataStream
     */
    parseStream(xmlDataStream: fs.ReadableStream): any;
    /**
     * Add Entity which is not by default supported by this library
     * @param {string} key
     * @param {string} value
     */
    addEntity(key: string, value: string): void;
}
