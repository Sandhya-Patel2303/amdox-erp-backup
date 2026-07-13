const mongoose=require("mongoose");

const leaveSchema=new mongoose.Schema({

user:{
type:mongoose.Schema.Types.ObjectId,
ref:"User",
required:true
},

leaveType:{
type:String,
required:true
},

fromDate:{
type:String,
required:true
},

toDate:{
type:String,
required:true
},

reason:{
type:String
},

status:{
type:String,
default:"Pending"
}

},
{
timestamps:true
}
);

module.exports=
mongoose.model(
"Leave",
leaveSchema
);