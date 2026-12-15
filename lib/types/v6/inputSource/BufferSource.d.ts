export default class BufferSource {
    constructor(bytesArr: any);
    line: number;
    cols: number;
    buffer: any;
    startIndex: number;
    readCh(): string;
    readChAt(index: any): string;
    readStr(n: any, from: any): any;
    readUpto(stopStr: any): any;
    readUptoCloseTag(stopStr: any): any;
    readFromBuffer(n: any, shouldUpdate: any): any;
    updateBufferBoundary(n?: number): void;
    canRead(n: any): boolean;
}
