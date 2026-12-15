export default class DocTypeReader {
    constructor(options: any, xmlVersion: any);
    suppressValidationErr: boolean;
    options: any;
    xmlVersion: any;
    setXmlVersion(xmlVersion?: number): void;
    readDocType(xmlData: any, i: any): {
        entities: any;
        i: any;
    };
    readEntityExp(xmlData: any, i: any): any[];
    readNotationExp(xmlData: any, i: any): {
        notationName: any;
        publicIdentifier: any;
        systemIdentifier: any;
        index: number;
    };
    readIdentifierVal(xmlData: any, i: any, type: any): any[];
    readElementExp(xmlData: any, i: any): {
        elementName: any;
        contentModel: string;
        index: any;
    };
    readAttlistExp(xmlData: any, i: any): {
        elementName: any;
        attributeName: any;
        attributeType: string;
        defaultValue: string;
        index: any;
    };
}
