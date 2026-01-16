import { Status } from "../../../types/enums"
import { IUser } from "../../../types/generalTyps";
import mongoose, {Schema} from "mongoose"
import { hashPassword } from "../../../util/passWordHash";




const userSchema = new Schema<IUser>({
    username:{
        type:String,
        require:true,
        unique:true
    },
    email:{
        type:String,
        require: true,
        unique:true
    },
    status:{
        type: String,
        enum:  Object.values(Status),
        default: Status.ONLINE
    },
    password:{
        type:String,
        required:true
    },
    lastSeen:{
        type: Date
    },
    profilePicture: {
        type:String
    },
    friends: [
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"         
        }
    ]
},
{
    timestamps:true
})

userSchema.pre("save",async function(next){
    
    if (!this.isModified("password")){
        return ; 
    }

    this.password = await hashPassword(this.password) ;
    
})

const UserModel =  mongoose.models.User ||  mongoose.model<IUser>("User", userSchema);



export default UserModel;