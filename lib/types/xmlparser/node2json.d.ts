/**
 *
 * @param {array} node
 * @param {any} options
 * @param {Matcher} matcher - Path matcher instance
 * @returns
 */
export default function prettify(node: any[], options: any, matcher: Matcher, readonlyMatcher: any): {
    type: string;
    children: any[];
};
