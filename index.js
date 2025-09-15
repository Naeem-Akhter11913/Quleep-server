require('dotenv').config();
const express = require('express');
const cookiePareser = require('cookie-parser');
const cors = require('cors')
const { corsOptions } = require('./src/utils/cors');
require('./src/lib/db')

const PORT = 8080

const app = express();

const authRoute = require('./src/routes/auth.route');
const productRoute = require('./src/routes/product.route');
app.use(cors(corsOptions))
app.use(express.json());
app.use(cookiePareser());


app.use('/api-1.0/quleep',authRoute)
app.use('/api-1.0/quleep',productRoute)




app.listen(8080, _ => {
    console.log(`Server is running on port ${PORT}`);
})