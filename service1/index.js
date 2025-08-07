const express = require('express');

const app = express();

app.get('/',(req,res)=>{
	res.send('Service1 Test api');
});

const PORT = 3001;

app.listen(PORT, ()=>console.log(`Service1 listening on port:${PORT}`));
