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
exports.deleteTransaction = async (req, res) => {

  try {

    await Transaction.findByIdAndDelete(req.params.id);

    res.status(200).json({

      success: true,
      message: "Transaction deleted"

    });

  } catch (error) {

    res.status(500).json({

      message: error.message

    });

  }

};
exports.updateTransaction = async (req, res) => {

  try {

    const data = await Transaction.findByIdAndUpdate(

      req.params.id,

      req.body,

      {

        new: true

      }

    );

    res.status(200).json({

      success: true,

      data

    });

  } catch (error) {

    res.status(500).json({

      message: error.message

    });

  }

};