import { ref } from 'vue'

type Tema = 'claro' | 'escuro'

// A mesma chave é lida pelo script do index.html, que aplica o tema antes da primeira pintura.
const CHAVE = 'tema'

const tema = ref<Tema>(document.documentElement.dataset.theme === 'escuro' ? 'escuro' : 'claro')

export function useTema() {
  function alternar() {
    tema.value = tema.value === 'escuro' ? 'claro' : 'escuro'
    document.documentElement.dataset.theme = tema.value
    try {
      localStorage.setItem(CHAVE, tema.value)
    } catch {
      // Armazenamento bloqueado: o tema vale só até recarregar.
    }
  }

  return { tema, alternar }
}
