export function buildOptions(options: any): {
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
export function registerCommonValueParsers(options: any): {
    trim: trimParser;
    boolean: booleanParser;
    number: numberParser;
    currency: currencyParser;
};
import trimParser from "../valueParsers/trim.js";
import booleanParser from "../valueParsers/booleanParser.js";
import numberParser from "../valueParsers/number.js";
import currencyParser from "../valueParsers/currency.js";
