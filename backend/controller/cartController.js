import userModel from "../models/userModel.js";

//add to cart
const addToCart=async(req,res)=>{
  try {
    const userData=await userModel.findOne({_id:req.body.userId});
    let cartData=await userData.cartData;
    if(!cartData[req.body.itemId]){
        cartData[req.body.itemId]=1;
    }else{
        cartData[req.body.itemId] +=1;
    }
    await userModel.findByIdAndUpdate(req.body.userId,{cartData});
    res.json({sucess:true,message:"Added To Cart"});
  } catch (error) {
    console.log(error);
    res.json({sucess:false,message:"Error"});
  }
}

//remove from cart
const removeFromCart=async(req,res)=>{
  try {
     const userData=await userModel.findOne({_id:req.body.userId});
    let cartData=await userData.cartData;
    if(cartData[req.body.itemId]>0){
        cartData[req.body.itemId]-=1;
    }
     await userModel.findByIdAndUpdate(req.body.userId,{cartData});
    res.json({sucess:true,message:"Remove from cart"});
    
  } catch (error) {
    console.log(error);
    res.json({sucess:false,message:"Error"});
  }
}

//fetch user cart data
const getCart=async(req,res)=>{
  try {
    const userData=await userModel.findOne({_id:req.body.userId});
    let cartData=await userData.cartData;
    res.json({sucess:true,cartData});
  } catch (error) {
    console.log(error);
    res.json({sucess:false,message:"Error"});
  }
}

export {addToCart,removeFromCart,getCart};