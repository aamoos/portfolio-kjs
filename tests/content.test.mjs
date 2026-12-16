import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, readFile, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import ts from 'typescript'

const temp = await mkdtemp(join(tmpdir(), 'portfolio-content-'))
let data
try {
  for (const name of ['legacy', 'portfolio']) {
    const source = await readFile(
      new URL(`../src/data/${name}.ts`, import.meta.url),
      'utf8',
    )
    const { outputText } = ts.transpileModule(source, {
      compilerOptions: {
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.ES2022,
      },
    })
    await writeFile(
      join(temp, `${name}.mjs`),
      outputText.replace("from './legacy'", "from './legacy.mjs'"),
    )
  }
  data = await import(pathToFileURL(join(temp, 'portfolio.mjs')).href)
} finally {
  await rm(temp, { recursive: true, force: true })
}

test('career counts employed months, excludes the gap, and follows Seoul month boundaries', () => {
  assert.deepEqual(data.careerDuration(new Date('2026-12-16T00:00:00Z')), {
    years: 8,
    months: 10,
    yearNumber: 9,
    asOf: '2026.12',
  })
  for (const month of ['06', '07', '08']) {
    const duration = data.careerDuration(new Date(`2021-${month}-15T00:00:00Z`))
    assert.equal(duration.years * 12 + duration.months, 42)
  }
  assert.equal(data.careerDuration(new Date('2026-12-31T15:00:00Z')).months, 11)
  assert.equal(
    data.careerDuration(new Date('2027-01-31T15:00:00Z')).yearNumber,
    10,
  )
  assert.equal(data.careerDuration(new Date('2017-01-01T00:00:00Z')).years, 0)
})

test('all original projects and links survive the reorganization', async () => {
  const original = JSON.parse(
    await readFile(
      new URL('../docs/original-content.json', import.meta.url),
      'utf8',
    ),
  )
  const allWork = [...data.featuredWork, ...data.otherWork]
  const allSide = [...data.featuredSide, ...data.otherSide]
  assert.equal(data.featuredWork.length, 6)
  assert.equal(data.featuredSide.length, 7)
  assert.equal(allWork.length, original.careers.length + 2)
  assert.equal(new Set(allWork.map((p) => p.id)).size, allWork.length)
  for (const old of original.projects) {
    const current = allSide.find((p) => p.id === old.title)
    assert.ok(current, old.title)
    assert.equal(current.repo, old.repo)
    assert.equal(current.demo, old.demo)
    assert.equal(current.image, old.image)
  }
  const simulator = allSide.find((p) => p.id === 'dividend')
  assert.equal(simulator.repo, 'https://github.com/aamoos/stock')
  assert.equal(simulator.demo, 'https://stock-ten-iota.vercel.app/')
  assert.equal(simulator.stack, '')
  assert.equal(data.isWebUrl('https://github.com/aamoos/frontend-todo'), false)
  assert.equal(data.isWebUrl('https://github.com/aamoos/vue-stock'), true)
})

test('unverified legacy outcome claims stay out of public content', () => {
  const visible = JSON.stringify([...data.featuredWork, ...data.otherWork])
  assert.doesNotMatch(visible, /만족도 95%|정확도 100%|오류율 0%|성과:/)
  assert.match(
    data.featuredWork.find((p) => p.id === 'police').period,
    /2026\.05/,
  )
  assert.match(data.featuredWork.find((p) => p.id === 'oidc').period, /상위/)
})
