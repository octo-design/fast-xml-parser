export default class XMLParser {
    /**
     * Returns a Symbol that can be used to access the metadata
     * property on a node.
     *
     * If Symbol is not available in the environment, an ordinary property is used
     * and the name of the property is here returned.
     *
     * The XMLMetaData property is only present when `captureMetaData`
     * is true in the options.
     */
    static getMetaDataSymbol(): any;
    constructor(options: any);
    externalEntities: {};
    options: any;
    /**
     * Parse XML dats to JS object
     * @param {string|Uint8Array} xmlData
     * @param {boolean|Object} validationOption
     */
    parse(xmlData: string | Uint8Array, validationOption: boolean | any): any[] | {
        type: string;
        children: any[];
    };
    /**
     * Add Entity which is not by default supported by this library
     * @param {string} key
     * @param {string} value
     */
    addEntity(key: string, value: string): void;
}
