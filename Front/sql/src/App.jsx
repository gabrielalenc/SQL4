import { useEffect, useState } from "react"
import axios from "axios"
import "./app.css"

function App() {
  const [usuarios, setUsuarios] = useState([])
  const [livros, setLivros] = useState([])
  const [emprestimos, setEmprestimos] = useState([])

  const [novoUsuario, setNovoUsuario] = useState({ nome: "", email: "" })
  const [novoLivro, setNovoLivro] = useState({ autor: "", titulo: "" })
  const [emprestimo, setEmprestimo] = useState({ usuarioId: "", livroId: "", data_emprestimo: "", data_devolucao: "" })

  useEffect(() => {
    buscarDados()
  }, [])

  function buscarDados() {
    axios.get("http://localhost:4000/usuarios").then(res => setUsuarios(res.data))
    axios.get("http://localhost:4000/livros").then(res => setLivros(res.data))
    axios.get("http://localhost:4000/emprestimos").then(res => setEmprestimos(res.data))
  }

  function adicionarUsuario(e) {
    e.preventDefault()
    if (!novoUsuario.nome || !novoUsuario.email) {
      alert("Preencha todos os campos do usuário!")
      return
    }
    axios.post("http://localhost:4000/usuarios", novoUsuario).then(() => {
      setNovoUsuario({ nome: "", email: "" })
      buscarDados()
    })
  }

  function adicionarLivro(e) {
    e.preventDefault()
    axios.post("http://localhost:4000/livros", novoLivro).then(() => {
      setNovoLivro({ autor: "", titulo: "" })
      buscarDados()
    })
  }

  function excluirUsuario(id) {
    axios.delete(`http://localhost:4000/usuarios/${id}`).then(() => buscarDados())
  }

  function excluirLivro(id) {
    axios.delete(`http://localhost:4000/livros/${id}`).then(() => buscarDados())
  }

  function deletarEmprestimo(id) {
    axios
      .delete(`http://localhost:4000/emprestimos/${id}`)
      .then(() => {
        buscarDados();
      })
      .catch((erro) => {
        console.error("Erro ao deletar:", erro);
      });
  }


  function adicionarEmprestimo(e) {
    e.preventDefault()
    axios.post("http://localhost:4000/emprestimos", emprestimo).then(() => {
      setEmprestimo({ usuarioId: "", livroId: "", data_emprestimo: "", data_devolucao: "" })
      buscarDados()
    })
  }

  return (
    <>
      <h2>Adicionar Usuário</h2>
      <form onSubmit={adicionarUsuario}>
        <input
          type="text"
          placeholder="Nome"
          value={novoUsuario.nome}
          onChange={e => setNovoUsuario({ ...novoUsuario, nome: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          value={novoUsuario.email}
          onChange={e => setNovoUsuario({ ...novoUsuario, email: e.target.value })}
        />
        <button type="submit">Adicionar</button>
      </form>

      <h2>Usuários</h2>
      {usuarios.map(li => (
        <li key={li.id}>
          Nome: {li.nome} -------------- Email: {li.email}
          <button onClick={() => excluirUsuario(li.id)}>Excluir</button>
        </li>
      ))}

      <h2>Adicionar Livro</h2>
      <form onSubmit={adicionarLivro}>
        <input
          type="text"
          placeholder="Autor"
          value={novoLivro.autor}
          onChange={e => setNovoLivro({ ...novoLivro, autor: e.target.value })}
        />
        <input
          type="text"
          placeholder="Título"
          value={novoLivro.titulo}
          onChange={e => setNovoLivro({ ...novoLivro, titulo: e.target.value })}
        />
        <button type="submit">Adicionar</button>
      </form>

      <h2>Livros</h2>
      {livros.map(li => (
        <li key={li.id}>
          Autor: {li.autor} -------------- Título: {li.titulo}
          <button onClick={() => excluirLivro(li.id)}>Excluir</button>
        </li>
      ))}

      <h2>Adicionar Empréstimo</h2>
      <form onSubmit={adicionarEmprestimo}>
        <select value={emprestimo.usuarioId} onChange={e => setEmprestimo({ ...emprestimo, usuarioId: e.target.value })}>
          <option value="">Selecione o usuário</option>
          {usuarios.map(u => <option key={u.id} value={u.id}>{u.nome}</option>)}
        </select>
        <select value={emprestimo.livroId} onChange={e => setEmprestimo({ ...emprestimo, livroId: e.target.value })}>
          <option value="">Selecione o livro</option>
          {livros.map(l => <option key={l.id} value={l.id}>{l.titulo}</option>)}
        </select>
        <input
          type="date"
          value={emprestimo.data_emprestimo}
          onChange={e => setEmprestimo({ ...emprestimo, data_emprestimo: e.target.value })}
        />
        <input
          type="date"
          value={emprestimo.data_devolucao}
          onChange={e => setEmprestimo({ ...emprestimo, data_devolucao: e.target.value })}
        />
        <button type="submit">Adicionar</button>
      </form>




      <h2>Empréstimos</h2>
      {emprestimos.map((li, idx) => (
        <li key={`emp-${li.id}-${idx}`}>
          Nome: {li.nome} --------------
          Título: {li.titulo} --------------
          Autor: {li.autor} --------------
          Data de Devolução: {li.data_devolucao} --------------
          Data de Empréstimo: {li.data_emprestimo} --------------
          <button onClick={() => deletarEmprestimo(li.id)}>Excluir</button>


        </li>
      ))}




    </>
  )
}

export default App