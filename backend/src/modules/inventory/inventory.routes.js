const express=require("express");

const router=express.Router();

const {

getProducts,
createProduct,
updateProduct,
deleteProduct

}=require("./inventory.controller");

router.get(
"/products",
getProducts
);

router.post(
"/products",
createProduct
);

router.patch(
"/products/:id",
updateProduct
);

router.delete(
"/products/:id",
deleteProduct
);

module.exports=router;