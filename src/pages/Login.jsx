import { useState } from "react"

export function Login({ setLogado }) {
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")

    function handleLogin() {
        if (email === "" || senha === "") {
            alert("Preencha todos os campos")
            return
        }

        setLogado(true)
    }

    return (
        <div>
            <h1>Login</h1>

            <input
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <br /><br />

            <input
                placeholder="Senha"
                type="password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
            />
            <br /><br />    
            <button onClick={handleLogin}>Entrar</button>
        </div>
    )
}
