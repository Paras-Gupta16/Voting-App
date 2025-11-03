import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import router from './router/voterRoutes.js';
import mongoose from 'mongoose';

const PORT = process.env.PORT || 5000;

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI,{}).then(()=>{
    console.log("MongoDb connected");
}).catch((err)=>{
    console.error("Error connecting to MongoDb",err);
});



app.get('/', (req, res) => {
    res.send('Voting App Backend is running');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


app.use('/api/voter', router); // add new user
app.use('/infromation',router); // get infomation of the voter
app.use("/allvoters",router) // this api fetch all the voters from the blockchain of a particular poll address
app.use("/pollbooths",router) // this api fetch all the poll booths from the blockchain of a particular poll address
app.use("/castvote",router) // this api is used to cast vote for a particular voter
app.use("/createpollbooth",router) // this api is used to create a new poll booth

