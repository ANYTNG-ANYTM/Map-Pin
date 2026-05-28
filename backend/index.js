const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const pinRoute = require('./routes/pins');
const userRoute = require('./routes/user');



require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);



dotenv.config();
const app = express();

app.use(express.json());

mongoose.connect(process.env.MONGO_URL)
    .then(() => {
    console.log('Connected to MongoDB!')
})
.catch((err) => {
    console.error('Error connecting to MongoDB:', err)
});

app.use('/api/pins', pinRoute);
app.use('/api/users', userRoute);

app.listen(8000, () => {
    console.log('Server is running on port 8000')
})