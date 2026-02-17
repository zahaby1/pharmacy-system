
import mongoose from 'mongoose';

export const DBconnection=()=>{
     return mongoose.connect(process.env.DATABASE_URL)
    .then(()=>{console.log('DB connect successfully');
    })
    .catch(()=>{console.log("error connection");
    })
} 
