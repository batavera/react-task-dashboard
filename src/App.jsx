import { useEffect, useState } from "react"
import { Login } from "./pages/Login"
import { Dashboard } from "./pages/Dashboard"
import "./App.css"

function App() {
  const [logado, setLogado] = useState(() => {
    const logadoSalvo = localStorage.getItem("logado")
    return logadoSalvo === "true"
  })

  useEffect(() => {
    localStorage.setItem("logado", logado)
  }, [logado])

  if (logado) {
    return <Dashboard setLogado={setLogado} />
  }

  return <Login setLogado={setLogado} />
}

export default App
