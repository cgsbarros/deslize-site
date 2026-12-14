// Baixa, na hora do build, o instalador do Windows (.exe) da última release do app
// (github.com/cgsbarros/deslize, repositório privado) e o publica junto com o site em
// /download/<arquivo>.exe, com o atalho fixo /windows.
//
// Precisa da variável DESLIZE_GITHUB_TOKEN: um token "fine-grained" só com leitura de
// Contents no repositório do app. Sem ela (ou se algo falhar), o build segue normalmente
// e a seção Baixar mostra "em breve".
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { defineNuxtModule, useLogger } from '@nuxt/kit'
import type { Instalador } from '../shared/types/instalador'


const REPO = process.env.DESLIZE_REPO || 'cgsbarros/deslize'
const ARQUIVO_EXE = /^Deslize-[\d.]+\.exe$/

export default defineNuxtModule({
  meta: { name: 'deslize-instalador' },
  async setup(_, nuxt) {
    const log = useLogger('instalador')
    const pasta = join(nuxt.options.rootDir, '.instalador')
    nuxt.options.nitro.publicAssets ||= []
    nuxt.options.nitro.publicAssets.push({ dir: pasta, baseURL: '/', maxAge: 0 })

    let info: Instalador | null = null
    try {
      info = await baixar(pasta, log)
    }
    catch (e) {
      log.warn(`Instalador do Windows não baixado: ${(e as Error).message}`)
    }
    if (!info) await mkdir(pasta, { recursive: true })
    nuxt.options.runtimeConfig.public.instalador = info as never
  },
})

async function baixar(pasta: string, log: ReturnType<typeof useLogger>): Promise<Instalador | null> {
  const token = process.env.DESLIZE_GITHUB_TOKEN
  if (!token) {
    log.info('Sem DESLIZE_GITHUB_TOKEN: o site sai sem o instalador do Windows ("em breve").')
    return null
  }
  const api = (caminho: string, accept = 'application/vnd.github+json') =>
    fetch(`https://api.github.com${caminho}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': accept,
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': 'deslize-site-build',
      },
    })

  const r = await api(`/repos/${REPO}/releases/latest`)
  if (!r.ok) throw new Error(`GitHub respondeu ${r.status} ao buscar a última release de ${REPO}`)
  const release = await r.json() as {
    tag_name: string
    published_at: string
    assets: { id: number, name: string, size: number }[]
  }
  const asset = release.assets.find(a => ARQUIVO_EXE.test(a.name))
  if (!asset) throw new Error(`a release ${release.tag_name} não tem um Deslize-X.Y.Z.exe`)

  const destino = join(pasta, 'download', asset.name)
  let dados: Buffer
  if (existsSync(destino) && (await readFile(destino)).length === asset.size) {
    dados = await readFile(destino)
  }
  else {
    // o GitHub responde com um redirecionamento para o armazenamento; o fetch segue
    // e não repassa o token para outro domínio
    const d = await api(`/repos/${REPO}/releases/assets/${asset.id}`, 'application/octet-stream')
    if (!d.ok) throw new Error(`GitHub respondeu ${d.status} ao baixar ${asset.name}`)
    dados = Buffer.from(await d.arrayBuffer())
    if (dados.length !== asset.size) throw new Error(`${asset.name} veio com ${dados.length} bytes, esperado ${asset.size}`)
    await rm(join(pasta, 'download'), { recursive: true, force: true })
    await mkdir(join(pasta, 'download'), { recursive: true })
    await writeFile(destino, dados)
  }

  const arquivo = `/download/${asset.name}`
  // atalho fixo para divulgar: deslize-app.pages.dev/windows sempre leva à versão mais nova
  await writeFile(join(pasta, '_redirects'), `/windows ${arquivo} 302\n`)

  const info: Instalador = {
    versao: release.tag_name.replace(/^v/, ''),
    arquivo,
    nome: asset.name,
    tamanho: asset.size,
    sha256: createHash('sha256').update(dados).digest('hex'),
    data: release.published_at,
  }
  log.success(`Instalador do Windows ${info.versao} incluído em ${arquivo} (${(info.tamanho / 1048576).toFixed(1)} MB)`)
  return info
}
