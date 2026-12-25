import { describe, it, expect } from 'vitest'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { join } from 'node:path'

const assets = join(process.cwd(), 'dist', 'assets')
const built = existsSync(assets)

function gzipKB(file: string): number {
  return gzipSync(readFileSync(join(assets, file))).length / 1024
}

describe.skipIf(!built)('bundle 大小預算（需先 npm run build）', () => {
  const files = built ? readdirSync(assets) : []

  it('主 CSS gzip < 40KB', () => {
    const css = files.filter((f) => /^index-.*\.css$/.test(f))
    expect(css.length).toBeGreaterThan(0)
    for (const f of css) expect(gzipKB(f)).toBeLessThan(40)
  })

  it('入口 JS gzip < 200KB', () => {
    const js = files.filter((f) => /^index-.*\.js$/.test(f))
    expect(js.length).toBeGreaterThan(0)
    for (const f of js) expect(gzipKB(f)).toBeLessThan(200)
  })
})
