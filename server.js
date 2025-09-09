const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})

//array di oggetti posts 
const posts = [
    {
        id: 1,
        titolo: "Ciambellone",
        contenuto: "foto ciambellone",
        immagine: "images/ciambellone.jpeg",
        tags: [""]
    },
    {
        id: 2,
        titolo: "Cracker barbabietola ",
        contenuto: "",
        immagine: "images/cracker_barbabietola.jpeg",
        tags: [""]
    },
    {
        id: 3,
        titolo: "Pane fritto dolce",
        contenuto: "",
        immagine: "images/pane_fritto_dolce.jpeg",
        tags: [""]
    },
    {
        id: 4,
        titolo: "Pasta barbabietola",
        contenuto: "",
        immagine: "images/pasta_barbabietola.jpeg",
        tags: [""]
    },
    {
        id: 5,
        titolo: "Torta paesana",
        contenuto: "",
        immagine: "images/torta_paesana.jpeg",
        tags: [""]
    }
]
//asset statici
app.use(express.static("public"));
/*Creare  le rotte necessario per l'entità post all'interno di server.js e creare le rotte
 per le operazioni CRUD (Index, Show, Create, Update e Delete)

Tutte le risposte saranno dei testi che confermeranno l’operazione che il server deve eseguire, 
secondo le convenzioni REST. 

 Bonus
Provare a restituire la lista dei post dalla rotta index, in formato json
Provare a restituire un singolo post dalla rotta show, sempre in formato json */

//INDEX ROUTE, mostra lista
app.get("/api/posts", (req, res) => {
    res.json(posts)
});

//SHOW ROUTE, mostra il singolo post
app.get("/api/posts/:id", (req, res) => {
    // res.send("Shows the single post with ID:" + req.params.id)
    const id = req.params.id
    const post = posts.find(item => item.id === parseInt(id))
    if (!post) { //se post non esiste
        return res.status(404).json({
            error: "not found"
        })
    };
    res.send(post);

});

//STORE ROUTE, creazione nuovo post
app.post("/api/posts/new", (req, res) => {
    res.send("Inserisci un nuovo post");
})

//UPDATE ROUTE, aggiorna singolo post
app.put("/api/posts/:id", (req, res) => {
    res.send("Update a single post with ID:" + req.params.id);

})

//MODIFY ROUTE, modifica singolo post
app.patch("/api/posts/:id", (req, res) => {
    res.send("Partial update of a single post with ID:" + req.params.id);
})

//DESTROY ROUTE, cancella il singolo post
app.delete("/api/posts/:id", (req, res) => {
    res.send("Delete the single post with ID:" + req.params.id);
})