import { onMounted, ref } from 'vue'

type Tema = 'claro' | 'escuro'

// A mesma chave é lida pelo script do index.html, que aplica o tema antes da primeira pintura.
const CHAVE = 'tema'

// O HTML pronto sai no claro; a escolha da pessoa é lida depois que o Vue assume a página.
const tema = ref<Tema>('claro')

export function useTema() {
  onMounted(() => {
    if (document.documentElement.dataset.theme === 'escuro') tema.value = 'escuro'
  })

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
