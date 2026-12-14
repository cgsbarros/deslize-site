/** Instalador do Windows incluído no site pelo build (modules/instalador.ts). */
export interface Instalador {
  versao: string
  arquivo: string
  nome: string
  tamanho: number
  sha256: string
  data: string
}
