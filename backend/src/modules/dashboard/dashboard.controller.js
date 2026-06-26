const Employee=require("../../models/employee.model");
const Product=require("../../models/product.model");
const Transaction=require("../../models/transaction.model");

exports.getDashboardStats=async(req,res)=>{

try{

const employeeCount=
await Employee.countDocuments({
isDeleted:false
});

const products=
await Product.countDocuments();

const income=
await Transaction.aggregate([

{
$match:{
type:"income"
}
},

{
$group:{
_id:null,
total:{
$sum:"$amount"
}
}
}

]);

const expense=
await Transaction.aggregate([

{
$match:{
type:"expense"
}
},

{
$group:{
_id:null,
total:{
$sum:"$amount"
}
}
}

]);

const totalIncome=
income.length>0
? income[0].total
:0;

const totalExpense=
expense.length>0
? expense[0].total
:0;

const netProfit=
totalIncome-totalExpense;

res.status(200).json({

employeeCount,
products,
revenue:totalIncome,
totalExpense,
netProfit

});

}catch(error){

res.status(500).json({

message:error.message

});

}

};