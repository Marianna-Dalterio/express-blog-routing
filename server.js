const express = require('express')
const app = express()
const port = 3000
//importo il documento router
const postsRouter = require("./routers/posts");

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
//dico ad express che può usare il file router
app.use("/api/posts", postsRouter);

//asset statici
app.use(express.static("public"));

