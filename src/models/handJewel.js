import mongoose from "mongoose"

const HandJewelSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        trim: true,
    },
    categoryId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Category",
        required:true
    },
    price:{
        type: Number,
        required: true,
        trim: true,
        min:0
    },
    images:{
        type:Array
    },
    description:{

    },
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
        index:true
    }
},
{timestamps:true}

)

HandJewelSchema.index({product:1 , user: 1 , } ,{unique:true})


export default mongoose.model("HandJewel", HandJewelSchema)