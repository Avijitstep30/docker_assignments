const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req,res)=>{
res.send(`
<form action="/submit" method="POST">
Item Name <input name="itemName"/><br/>
Item Description <input name="itemDescription"/><br/>
<button type="submit">Submit</button>
</form>
`)
})

app.post('/submit', async(req,res)=>{

await axios.post('http://backend:5000/submit',{
itemName:req.body.itemName,
itemDescription:req.body.itemDescription
})

res.send("Data Sent To Backend")

})

app.listen(3000)