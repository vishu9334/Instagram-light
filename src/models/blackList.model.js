import mongoose,{Schema} from "mongoose";

const blackListSchema = new Schema({
    token: {
        type: [String],
        required: true
    },
    userId:{
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
},{timestamps:true})


const BlackList = mongoose.model("BlackList", blackListSchema);

export default BlackList;