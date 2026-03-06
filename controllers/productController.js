const Product=require('../models/Product');
const StockLog=require('../models/StockLog');

// Create a new product
exports.createProduct=async(req,res)=>{
    try {
        const product=await Product.create(req.body);
        res.status(201).json(product)
    } catch (error) {
        res.status(400).json({message:error.message})
    }
}
//update stock
exports.updateStock=async(req,res)=>{
    try {
        const {quantity,type}=req.body;
        // /type = IN or OUT
        const product =await Product.findById(req.params.id);
        if(!product){
            return res.status(404).json({message:'Product not found'})
        }
        const previousQuantity = product.quantity;
        if(type==='OUT'&&product.quantity<quantity){
            return res.status(400).json({message:'Insufficient stock'})
        }
        if(type==='IN'){
            product.quantity+=quantity;
        }else{
            product.quantity-=quantity;
        }
        await product.save();

        //create stock log
        await StockLog.create({
            product: product._id,
            changeType: type,
            quantityChanged: quantity,
            previousQuantity,
            newQuantity: product.quantity
        })
        //low stock alert
        let alert=null
        if (product.quantity <= product.lowStockThreshold) {
            alert = "⚠️ Low Stock Alert!";
        }
        res.status(200).json({
            message:'Stock updated successfully',
            currentStock:product.quantity,
            alert
        })
    } catch (error) {
        res.status(400).json({message:error.message})
    }
}
// Get all products
exports.getProducts = async (req, res) => {
    const products = await Product.find();
    res.json(products);
};
//Get stock history
exports.getStockHistory=async(req,res)=>{
    const logs=await StockLog.find().populate('product','name quantity').sort({createdAt:-1})
    res.json(logs);
}
