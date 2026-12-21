'use strict'

// The fork against range-parser 1.3.0 on the same headers: operations per
// second for each, and the ratio. Run with `npm run bench`. CI writes the
// table to the job summary.

const fs = require('node:fs')
const { Bench } = require('tinybench')
const fork = require('..')
const reference = require('range-parser-1.3.0')

// parseRange(size, str, options)
const cases = {
  'one range': [1000, 'bytes=0-499'],
  'a suffix': [1000, 'bytes=-200'],
  'three ranges': [1000, 'bytes=0-99,200-299,500-'],
  'six ranges, combined': [1000, 'bytes=0-9,10-19,5-30,100-200,150-250,900-', { combine: true }],
  'invalid': [1000, 'bytes=x-1']
}

async function main() {
  // the same results first
  for (const args of Object.values(cases)) {
    if (JSON.stringify(fork(...args)) !== JSON.stringify(reference(...args))) {
      throw new Error('different results for ' + JSON.stringify(args))
    }
  }

  const rows = []
  for (const [name, args] of Object.entries(cases)) {
    const bench = new Bench({ time: Number(process.env.BENCH_TIME_MS) || 500 })
    bench.add('1.3.0', () => reference(...args))
    bench.add('fork', () => fork(...args))
    await bench.run()
    const [ref, fk] = bench.tasks.map((t) => t.result.throughput.mean)
    rows.push('| ' + name + ' | ' + fmt(ref) + ' | ' + fmt(fk) + ' | ' + (fk / ref).toFixed(2) + 'x |')
  }
  const table = ['| parseRange with | 1.3.0 (ops/s) | fork (ops/s) | fork / 1.3.0 |', '|---|---:|---:|---:|']
    .concat(rows)
    .join('\n')
  console.log('Node.js ' + process.version + '\n\n' + table)
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(
      process.env.GITHUB_STEP_SUMMARY,
      '### Benchmark, Node.js ' + process.version + '\n\n' + table + '\n'
    )
  }
}

function fmt(n) {
  return Math.round(n).toLocaleString('en-US')
}

main()
