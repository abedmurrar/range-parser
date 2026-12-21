// The hand-written index.d.ts and the implementation's types must describe
// the same module: each is assignable to the other, and the implementation
// is assignable to its public type.
import parseRange = require('..')
import implementation = require('../src/index')
import type { RangeParser } from '../src/index'

const declared: RangeParser = parseRange
const implemented: typeof parseRange = null as unknown as RangeParser
const checked: RangeParser = implementation
void [declared, implemented, checked]

// what @types/range-parser users write
const result = parseRange(1000, 'bytes=0-499')
if (result === -1 || result === -2) {
  const code: parseRange.Result = result
  void code
} else {
  const type: string = result.type
  const first: parseRange.Range | undefined = result[0]
  void [type, first]
}
const combined: parseRange.Ranges | parseRange.Result = parseRange(1000, 'bytes=0-4,5-9', { combine: true })
const options: parseRange.Options = { combine: undefined }
void [combined, options]

// @ts-expect-error the size is a number
parseRange('1000', 'bytes=0-1')
// @ts-expect-error the header is a string
parseRange(1000, 42)
// @ts-expect-error combine is a boolean
parseRange(1000, 'bytes=0-1', { combine: 'yes' })
// @ts-expect-error the result may be -1 or -2
const ranges: parseRange.Ranges = parseRange(1000, 'bytes=0-1')
void ranges
