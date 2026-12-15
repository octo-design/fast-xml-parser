export default class EntitiesParser {
    constructor(replaceHtmlEntities: any);
    replaceHtmlEntities: any;
    docTypeEntities: {};
    lastEntities: {
        apos: {
            regex: RegExp;
            val: string;
        };
        gt: {
            regex: RegExp;
            val: string;
        };
        lt: {
            regex: RegExp;
            val: string;
        };
        quot: {
            regex: RegExp;
            val: string;
        };
    };
    addExternalEntities(externalEntities: any): void;
    addExternalEntity(key: any, val: any): void;
    addDocTypeEntities(entities: any): void;
    parse(val: any): string;
    /**
     * 1. Replace DOCTYPE entities
     * 2. Replace external entities
     * 3. Replace HTML entities if asked
     * @param {string} val
     */
    replaceEntitiesValue(val: string): string;
}
