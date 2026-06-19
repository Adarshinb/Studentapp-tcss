const mongoose = require('mongoose')

mongoose.connect("mongodb://user:user@ac-t12rq9u-shard-00-00.ja6rsv3.mongodb.net:27017,ac-t12rq9u-shard-00-01.ja6rsv3.mongodb.net:27017,ac-t12rq9u-shard-00-02.ja6rsv3.mongodb.net:27017/?ssl=true&replicaSet=atlas-sjxfen-shard-0&authSource=admin&appName=Cluster0")
.then(()=>{
    console.log("db connected")
})
.catch((err)=>{
    console.log(err)
})