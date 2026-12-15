export namespace defaultOptions {
    let preserveOrder: boolean;
    let removeNSPrefix: boolean;
    let stopNodes: any[];
    let htmlEntities: boolean;
    namespace tags {
        let unpaired: any[];
        namespace nameFor {
            let cdata: boolean;
            let comment: boolean;
            let text: string;
        }
        let separateTextProperty: boolean;
    }
    namespace attributes {
        let ignore: boolean;
        let booleanType: boolean;
        let entities: boolean;
    }
    let only: any[];
    let hierarchy: boolean;
    let skip: any[];
    let select: any[];
    let stop: any[];
    let OutputBuilder: any;
}
export function buildOptions(options: any): {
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
