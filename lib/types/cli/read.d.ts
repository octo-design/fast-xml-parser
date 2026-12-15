export default class ReadToEnd extends Transform {
    static readToEnd(stream: any, options: any, callback: any): ReadToEnd;
    constructor(options?: {});
    _encoding: any;
    _buffer: string;
    _transform(chunk: any, encoding: any, done: any): void;
    _flush(done: any): void;
}
import { Transform } from 'stream';
