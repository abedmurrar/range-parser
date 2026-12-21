# range-parser

[![NPM Version][npm-version-image]][npm-url]
[![NPM Downloads][npm-downloads-image]][npm-url]
[![Node.js Version][node-image]][node-url]
[![Build Status][ci-image]][ci-url]
[![Test Coverage][coveralls-image]][coveralls-url]

Range header field parser.

## This fork

This is [abedmurrar/range-parser](https://github.com/abedmurrar/range-parser), a fork of
[jshttp/range-parser](https://github.com/jshttp/range-parser) used by
[abedmurrar/express](https://github.com/abedmurrar/express). It behaves
exactly as the range-parser 1.3.0 on npm does (a differential test calls both
with random `Range` headers, sizes of every type and options, and compares
every result, error, conversion of `size` and read of `options`), and differs
only in how it is built:

  * strict TypeScript in `src/`, compiled to CommonJS (never ESM-only, so it
    stays on 1.x: 2.0.0 is ESM-only), with a hand-written `index.d.ts` in the
    shape of `@types/range-parser`
  * Node.js 22 or newer
  * tests on `node:test`, with 100% coverage, and a benchmark against 1.3.0

Its default branch `1.x` starts at jshttp/range-parser `eba9c7a`, the commit
whose `index.js` npm's 1.3.0 has. The upstream tag `v1.3.0` is two commits
later, with changes npm's 1.3.0 doesn't have (jshttp/range-parser#63 and #66).

It is not published to npm: abedmurrar/express vendors it.

## Installation

This is a [Node.js](https://nodejs.org/en/) module available through the
[npm registry](https://www.npmjs.com/). Installation is done using the
[`npm install` command](https://docs.npmjs.com/getting-started/installing-npm-packages-locally):

```sh
$ npm install range-parser
```

(That installs upstream's package. This fork isn't on npm; see "This fork".)

## API

<!-- eslint-disable no-unused-vars -->

```js
var parseRange = require('range-parser')
```

### parseRange(size, header, options)

Parse the given `header` string where `size` is the size of the selected
representation that is to be partitioned into subranges. An array of subranges
will be returned or negative numbers indicating an error parsing.

  * `-2` signals a malformed header string
  * `-1` signals an unsatisfiable range

<!-- eslint-disable no-undef -->

```js
// parse header from request
var subranges = parseRange(size, req.headers.range)

// the type of the subranges
if (subranges.type === 'bytes') {
  // the ranges
  subranges.forEach(function (r) {
    // do something with r.start and r.end
  })
}
```

#### Options

These properties are accepted in the options object.

##### combine

Specifies if overlapping & adjacent subranges should be combined, defaults to
`false`. When `true`, ranges will be combined and returned as if they were
specified that way in the header.

<!-- eslint-disable no-undef -->

```js
parseRange(100, 'bytes=50-55,0-10,5-10,56-60', { combine: true })
// => [
//      { start: 0,  end: 10 },
//      { start: 50, end: 60 }
//    ]
```

## License

[MIT](LICENSE)

[ci-image]: https://badgen.net/github/checks/jshttp/range-parser/master?label=ci
[ci-url]: https://github.com/jshttp/range-parser/actions/workflows/ci.yml
[coveralls-image]: https://badgen.net/coveralls/c/github/jshttp/range-parser/master
[coveralls-url]: https://coveralls.io/r/jshttp/range-parser?branch=master
[node-image]: https://badgen.net/npm/node/range-parser
[node-url]: https://nodejs.org/en/download
[npm-downloads-image]: https://badgen.net/npm/dm/range-parser
[npm-url]: https://npmjs.org/package/range-parser
[npm-version-image]: https://badgen.net/npm/v/range-parser
