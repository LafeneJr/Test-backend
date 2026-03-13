require('dotenv').config()
import app from "./app";



const PORT = process.env.PORT


app.listen(PORT, () => {
    console.log(`Server Successfully Connected on port ${PORT}`)    
})
