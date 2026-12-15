export default class StringSource {
    constructor(str: any);
    line: number;
    cols: number;
    buffer: any;
    startIndex: number;
    readCh(): any;
    readChAt(index: any): any;
    readStr(n: any, from: any): any;
    readUpto(stopStr: any): any;
    readUptoCloseTag(stopStr: any): any;
    readFromBuffer(n: any, updateIndex: any): any;
    updateBufferBoundary(n?: number): void;
    canRead(n: any): boolean;
}
