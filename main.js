const express = require("express")

const app = express()

const PORT = process.env.PORT || 8000;

app.get("/", (req, res) => {
    return res.json({ message: "hello shyam this is docker tool" })
})

app.listen(PORT, () => console.log(`SERVER STARTED ON PORT :${PORT} `))