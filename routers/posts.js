const express = require("express");
const router = express.Router();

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

//INDEX ROUTE, mostra lista
router.get("/", (req, res) => {
    res.json(posts)
});

//STORE ROUTE, creazione nuovo post
router.post("/", (req, res) => {
    res.send("Inserisci un nuovo post");
});

//SHOW ROUTE, mostra il singolo post
router.get("/:id", (req, res) => {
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

//UPDATE ROUTE, aggiorna singolo post
router.put("/:id", (req, res) => {
    res.send("Update a single post with ID:" + req.params.id);

});

//MODIFY ROUTE, modifica singolo post
router.patch("/:id", (req, res) => {
    res.send("Partial update of a single post with ID:" + req.params.id);
});

//DESTROY ROUTE, cancella il singolo post
router.delete("/:id", (req, res) => {
    res.send("Delete the single post with ID:" + req.params.id);
});


module.exports = router