const express = require("express")
const app = express()
const port = 3000

app.get('/', function (req, res) {
    res.send('welcome to first express application')
})
app.get('/about', function (req, res) {
    res.json({
        message: "welcome to first express application , this is about section",
        status: "Success",
    })
})


app.listen(port, () => {
    console.log("running the server in http://localhost:3000");
})

