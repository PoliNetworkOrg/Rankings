import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import test from "node:test"

const dir = (locale) =>
  new URL(`../src/i18n/messages/${locale}/`, import.meta.url)
const namespaces = (locale) =>
  readdirSync(dir(locale))
    .filter((file) => file.endsWith(".json"))
    .sort()
const load = (locale, file) =>
  JSON.parse(readFileSync(new URL(file, dir(locale)), "utf8"))

/** Every message of a namespace by its full key: `{ hero: { title: "…" } }` → `["hero.title", "…"]` */
function flatten(value, prefix = "") {
  if (typeof value === "string") return [[prefix, value]]
  assert.ok(
    value && typeof value === "object" && !Array.isArray(value),
    `${prefix}: only objects and strings`
  )
  return Object.entries(value).flatMap(([key, child]) =>
    flatten(child, prefix ? `${prefix}.${key}` : key)
  )
}

/** What a message needs from the code: its `{arguments}` and its `<tags>` */
function placeholders(message) {
  const args = [...message.matchAll(/\{\s*([A-Za-z0-9_]+)\s*[,}]/g)].map(
    (match) => `{${match[1]}}`
  )
  const tags = [...message.matchAll(/<\/?([A-Za-z0-9_]+)>/g)].map(
    (match) => `<${match[1]}>`
  )
  return [...new Set([...args, ...tags])].sort()
}

test("Italian and English have the same namespaces", () => {
  assert.deepEqual(namespaces("en"), namespaces("it"))
})

for (const file of namespaces("it")) {
  test(`${file}: English has exactly the Italian keys, with the same arguments and tags`, () => {
    const it = new Map(flatten(load("it", file)))
    const en = new Map(flatten(load("en", file)))
    const missing = [...it.keys()].filter((key) => !en.has(key))
    const extra = [...en.keys()].filter((key) => !it.has(key))
    assert.deepEqual(missing, [], `translate these keys in en/${file}`)
    assert.deepEqual(
      extra,
      [],
      `these keys of en/${file} are not in it/${file}`
    )
    for (const [key, text] of it) {
      assert.notEqual(text.trim(), "", `it/${file} ${key} is empty`)
      assert.notEqual(en.get(key).trim(), "", `en/${file} ${key} is empty`)
      assert.deepEqual(
        placeholders(en.get(key)),
        placeholders(text),
        `${file} ${key}: arguments or tags differ`
      )
    }
  })
}
