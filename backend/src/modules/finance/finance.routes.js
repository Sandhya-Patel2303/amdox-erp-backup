const express=require("express");

const router=express.Router();

const {

getTransactions,
createTransaction,
updateTransaction,
deleteTransaction

}=require("./finance.controller");

router.get(
"/transactions",
getTransactions
);

router.post(
"/transactions",
createTransaction
);

router.put(
"/transactions/:id",
updateTransaction
);

router.delete(
"/transactions/:id",
deleteTransaction
);

module.exports=router;