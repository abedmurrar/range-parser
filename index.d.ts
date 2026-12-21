// Hand-written, because tsc emits no declarations for a CommonJS
// `module.exports =` file. test/types.ts checks it against src/index.ts.
// The shape is that of @types/range-parser 1.2 (DefinitelyTyped, MIT), so
// code typed against @types/range-parser compiles unchanged.

export = RangeParser

/**
 * Parse the `Range` header `str` relative to a resource of `size` bytes.
 *
 * When ranges are returned, the array has a `type` property, the range type
 * (most commonly `bytes`). Each element has a `start` and an `end`.
 *
 * @returns `-1` when unsatisfiable and `-2` when syntactically invalid, ranges otherwise.
 */
declare function RangeParser(
  size: number,
  str: string,
  options?: RangeParser.Options
): RangeParser.Result | RangeParser.Ranges

declare namespace RangeParser {
  interface Ranges extends Array<Range> {
    type: string
  }
  interface Range {
    start: number
    end: number
  }
  interface Options {
    /** Combine overlapping and adjacent ranges into one. */
    combine?: boolean | undefined
  }
  type ResultUnsatisfiable = -1
  type ResultInvalid = -2
  type Result = ResultUnsatisfiable | ResultInvalid
}
