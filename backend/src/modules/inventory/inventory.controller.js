const Product = require("../../models/product.model");

exports.getProducts = async(req,res)=>{

try{

const products=
await Product.find();

res.status(200).json({

success:true,
data:products

});

}catch(error){

res.status(500).json({

message:error.message

});

}

};

exports.createProduct = async(req,res)=>{

try{

const product=
await Product.create(req.body);

res.status(201).json({

success:true,
data:product

});

}catch(error){

res.status(500).json({

message:error.message

});

}

};

exports.updateProduct=async(req,res)=>{

try{

const product=
await Product.findByIdAndUpdate(

req.params.id,
req.body,
{new:true}

);

res.status(200).json({

success:true,
data:product

});

}catch(error){

res.status(500).json({

message:error.message

});

}

};

exports.deleteProduct=async(req,res)=>{

try{

await Product.findByIdAndDelete(
req.params.id
);

res.status(200).json({

success:true,
message:"Product Deleted"

});

}catch(error){

res.status(500).json({

message:error.message

});

}

};