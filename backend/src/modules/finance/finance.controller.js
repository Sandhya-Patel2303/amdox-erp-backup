const Transaction=
require("../../models/transaction.model");

exports.getTransactions=
async(req,res)=>{

try{

const data=
await Transaction.find();

res.status(200).json({

success:true,
data

});

}catch(error){

res.status(500).json({
message:error.message
});

}

};

exports.createTransaction=
async(req,res)=>{

try{

const data=
await Transaction.create(
req.body
);

res.status(201).json({

success:true,
data

});

}catch(error){

res.status(500).json({
message:error.message
});

}

};