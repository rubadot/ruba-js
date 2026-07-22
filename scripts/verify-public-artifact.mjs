import { execFileSync } from 'node:child_process'
import {
  mkdtempSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join, relative } from 'node:path'

const forbiddenReference = new RegExp(['po', 'lar'].join(''), 'i')
const temporaryDirectory = mkdtempSync(
  join(tmpdir(), 'ruba-sdk-verification-'),
)
const packDirectory = join(temporaryDirectory, 'pack')
const extractDirectory = join(temporaryDirectory, 'extract')
mkdirSync(packDirectory)
mkdirSync(extractDirectory)

const findForbiddenReferences = (directory) => {
  const references = []

  const visit = (currentDirectory) => {
    for (const entry of readdirSync(currentDirectory, {
      withFileTypes: true,
    })) {
      const entryPath = join(currentDirectory, entry.name)
      const artifactPath = relative(directory, entryPath)

      if (forbiddenReference.test(artifactPath)) {
        references.push(artifactPath)
      }

      if (entry.isDirectory()) {
        visit(entryPath)
        continue
      }

      if (
        entry.isFile() &&
        forbiddenReference.test(readFileSync(entryPath).toString('utf8'))
      ) {
        references.push(artifactPath)
      }
    }
  }

  visit(directory)
  return [...new Set(references)]
}

try {
  const packOutput = execFileSync(
    'npm',
    ['pack', '--json', '--pack-destination', packDirectory],
    { encoding: 'utf8', maxBuffer: 100 * 1024 * 1024 },
  )
  const packResultStart = packOutput.lastIndexOf('\n[\n  {\n    "id":')
  const packResult = JSON.parse(
    packOutput.slice(packResultStart === -1 ? 0 : packResultStart + 1),
  )
  const tarballPath = join(packDirectory, packResult[0].filename)
  execFileSync('tar', ['-xzf', tarballPath, '-C', extractDirectory])

  const forbiddenReferences = findForbiddenReferences(extractDirectory)
  if (forbiddenReferences.length > 0) {
    throw new Error(
      `${packResult[0].name}@${packResult[0].version} contains forbidden public references:\n${forbiddenReferences.join('\n')}`,
    )
  }

  process.stdout.write(
    `Verified ${packResult[0].name}@${packResult[0].version}\n`,
  )
} finally {
  rmSync(temporaryDirectory, { recursive: true, force: true })
}
