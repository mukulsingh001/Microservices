const express = require('express');

const app = express();

app.get('/',(req,res)=>{
        res.send('Service2 Test api');
});                                                     
const PORT = 3002;

app.listen(PORT, ()=>console.log(`Service2 listening on port:${PORT}`));
