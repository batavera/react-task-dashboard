import { useState, useEffect } from "react"

export function Dashboard({ setLogado }) {
  const [tarefas, setTarefas] = useState(() => {
    const tarefasSalvas = localStorage.getItem("tarefas")
    return tarefasSalvas ? JSON.parse(tarefasSalvas) : []
  })

  const [novaTarefa, setNovaTarefa] = useState("")
  const [filtro, setFiltro] = useState("todos")
  const [editandoId, setEditandoId] = useState(null)
  const [textoEditando, setTextoEditando] = useState("")

  useEffect(() => {
    localStorage.setItem("tarefas", JSON.stringify(tarefas))
  }, [tarefas])

  function adicionarTarefa() {
    if (novaTarefa.trim() === "") return

    setTarefas([
      ...tarefas,
      {
        id: Date.now() + Math.random(),
        texto: novaTarefa,
        concluida: false
      }
    ])

    setNovaTarefa("")
  }

  function removerTarefa(id) {
    setTarefas(tarefas.filter(t => t.id !== id))
  }

  function iniciarEdicao(tarefa) {
    setEditandoId(tarefa.id)
    setTextoEditando(tarefa.texto)
  }

  function salvarEdicao(id) {
    const novas = tarefas.map(t =>
      t.id === id ? { ...t, texto: textoEditando } : t
    )

    setTarefas(novas)
    setEditandoId(null)
    setTextoEditando("")
  }

  function limparConcluidas() {
    setTarefas(tarefas.filter(t => !t.concluida))
  }

  function toggleConcluida(id) {
    const novas = tarefas.map(t =>
      t.id === id ? { ...t, concluida: !t.concluida } : t
    )
    setTarefas(novas)
  }

  const total = tarefas.length
  const concluidas = tarefas.filter(t => t.concluida).length
  const pendentes = total - concluidas

  const tarefasFiltradas = tarefas.filter(tarefa => {
    if (filtro === "pendentes") return !tarefa.concluida
    if (filtro === "concluidas") return tarefa.concluida
    return true
  })

  return (
    <div>
      <h1>Dashboard</h1>

      <p>
        Total: {total} | Concluídas: {concluidas} | Pendentes: {pendentes}
      </p>

      <button onClick={() => setLogado(false)}>Sair</button>

      <input
        placeholder="Nova tarefa"
        value={novaTarefa}
        onChange={(e) => setNovaTarefa(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") adicionarTarefa()
        }}
      />

      <button onClick={adicionarTarefa}>Adicionar</button>
      <button onClick={limparConcluidas} disabled={concluidas === 0}>
        Limpar Concluídas
      </button>

      <div>
        <button onClick={() => setFiltro("todos")}>Todos</button>
        <button onClick={() => setFiltro("concluidas")}>Concluídas</button>
        <button onClick={() => setFiltro("pendentes")}>Pendentes</button>
      </div>

      <ul>
        {tarefasFiltradas.map((tarefa) => (
          <li key={tarefa.id} className="item">

            {editandoId === tarefa.id ? (
              <>
                <input
                  value={textoEditando}
                  onChange={(e) => setTextoEditando(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") salvarEdicao(tarefa.id)
                    if (e.key === "Escape") setEditandoId(null)
                  }}
                  autoFocus
                />
                <button onClick={() => salvarEdicao(tarefa.id)}>
                  Salvar
                </button>
              </>
            ) : (
              <span
                className={tarefa.concluida ? "concluida" : ""}
                onClick={() => toggleConcluida(tarefa.id)}
                onDoubleClick={() => iniciarEdicao(tarefa)}
              >
                {tarefa.texto}
              </span>
            )}

            <button onClick={() => removerTarefa(tarefa.id)}>X</button>

          </li>
        ))}
      </ul>
    </div>
  )
}