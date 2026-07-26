const axios =require('axios');
const pythonApi=axios.create({
    baseURL:process.env.PYTHONURL||'http://localhost:8000',
    timeout:30000
})
module.exports=pythonApi