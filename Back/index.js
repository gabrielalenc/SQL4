const express = require("express")
const mysql = require("mysql2")
const cors = require("cors")

const app = express()
app.use(cors())
app.use(express.json())

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "biblioteca"
})

db.connect((error) => {
    if (error) {
        console.error("Erro ao conectar ao banco de dados:", error)
        return
    }
    console.log("Conectado ao banco de dados MySQL")
})


app.get("/usuarios", (req, res) => {
    db.query("SELECT * FROM usuarios", (error, resultado) => {
        if (error) {
            return res.status(404).json(error)

        }
        res.json(resultado)
    })
})

app.get("/livros", (req, res) => {
    db.query("SELECT * FROM livros", (error, resultado) => {
        if (error) {
            return res.status(404).json(error)

        }
        res.json(resultado)
    })
})
app.get("/emprestimos", (req, res) => {
    db.query("SELECT * FROM emprestimos JOIN usuarios on usuario_id = usuarios.id JOIN livros on livro_id = livros.id"
        
        , (error, resultado) => {
        if (error) {
            return res.status(404).json(error)

        }
        res.json(resultado)
    })
})


app.post("/usuarios", (req, res) => {
    const { nome, email } = req.body
    db.query(
        "INSERT INTO usuarios (nome, email) VALUES (?, ?)",
        [nome, email],
        (error, resultado) => {
            if (error) {
                return res.status(500).json(error)
            }
            res.json({ id: resultado.insertId, nome, email })
        }
    )
})


app.delete("/usuarios/:id", (req, res) => {
    const { id } = req.params
    db.query("DELETE FROM usuarios WHERE id = ?", [id], (error, resultado) => {
        if (error) {
            return res.status(500).json(error)
        }
        res.json({ mensagem: "Usuário excluído" })
    })
})


app.post("/livros", (req, res) => {
    const { titulo, autor } = req.body
    db.query(
        "INSERT INTO livros (titulo, autor) VALUES (?, ?)",
        [titulo, autor],
        (error, resultado) => {
            if (error) {
                return res.status(500).json(error)
            }
            res.json({ id: resultado.insertId, titulo, autor })
        }
    )
})


app.delete("/livros/:id", (req, res) => {
    const { id } = req.params
    db.query("DELETE FROM livros WHERE id = ?", [id], (error, resultado) => {
        if (error) {
            return res.status(500).json(error)
        }
        res.json({ mensagem: "Livro excluído" })
    })
})

app.post("/emprestimos", (req, res) => {
  const { usuarioId, livroId, data_emprestimo, data_devolucao } = req.body

  if (!usuarioId || !livroId || !data_emprestimo || !data_devolucao) {
    return res.status(400).json({ erro: "Campos obrigatórios ausentes" })
  }

  const sql = `
    INSERT INTO emprestimos (usuario_id, livro_id, data_emprestimo, data_devolucao)
    VALUES (?, ?, ?, ?)
  `
  db.query(sql, [usuarioId, livroId, data_emprestimo, data_devolucao], (error, resultado) => {
    if (error) return res.status(500).json(error)

    res.status(201).json({
      id: resultado.insertId, // 👈 garante que o front receba o ID
      usuarioId,
      livroId,
      data_emprestimo,
      data_devolucao
    })
  })
})

// DELETE empréstimos
app.delete("/emprestimos/:id", (req, res) => {
  const { id } = req.params
  db.query("DELETE FROM emprestimos WHERE id = ?", [id], (error, resultado) => {
    if (error) return res.status(500).json(error)
    res.json({ mensagem: "Empréstimo excluído" })
  })
})


app.listen(4000, () => {
    console.log("Servidor rodando na porta 4000")
})

