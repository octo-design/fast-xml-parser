declare class CurrencyParser {
    constructor(options: any);
    options: any;
    parse(val: any): any;
}
declare namespace CurrencyParser {
    export { defaultOptions };
}
export default CurrencyParser;
declare namespace defaultOptions {
    let maxLength: number;
}
