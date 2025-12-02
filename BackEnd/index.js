const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const cors = require("cors");
const port = 5000;
const multer = require("multer");
const path = require("path");

app.use(cors());
app.use(express.json());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// app.use("/uploads", express.static("uploads"));
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

const fs = require("fs");
const { log } = require("console");
const { types } = require("util");
const { ref } = require("process");
const uploadDir = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// storage config for multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // folder for images
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // unique filename
  }
});

const upload = multer({ storage: storage });



app.listen(port, () =>{
    try{
        console.log(`Server is Running on port ${port}`);
        mongoose.connect("mongodb+srv://ansal5652:ansal@cluster0.xucmjxg.mongodb.net/db_geargo");
        console.log("DB connected");
    }
    catch (err){
        console.error(err.message);
        process.exit(1);        
    }
});

//////////////////// ADMIN Schema Structure

const adminSchemaStructure = new mongoose.Schema({
    AdminName:{
        type: String,
        require: true,
    },
    AdminEmail: {
        type: String,
        require: true,
    },

    AdminPassword:{
        type: String,
        require: true,
    }
});

const Admin = new mongoose.model("adminCollection",adminSchemaStructure);

////////////////////  DISTRICT Schema Structure

const districtSchemaStructure = new mongoose.Schema({
    DistrictName:{
        type: String,
        require: true,
      

    }
});

const District = new mongoose.model("district_Collection",districtSchemaStructure);

app.post("/admin/district" , async (req,res)=>{
   try{
    const { DistrictName } = req.body;
    
    let newDistrict = await District.findOne({ DistrictName });
    
    if (newDistrict) {
        return res.json({ message : " already exists"});
    }

     newDistrict = new District({ DistrictName });

    await newDistrict.save();

    res.status(201).json({ message: "District added successfully" });
    
   }
   catch (err) {
    res.status(500).json({ error: err.message });
  }
})

app.get("/admin/district" , async (req,res) =>{
    try{
        const district = await District.find();
        res.json(district).status(200);
    }
    catch (err){
        console.error("Error in Code");
        res.send(err).status(500)
        
    }
})

app.delete("/admin/district/:id", async (req,res) =>{
    try{
        const ID = req.params.id;
        await District.findByIdAndDelete(ID); /// Delete the particular Item
        
        const district = await District.find();
        res.json(district);
    }
    catch (err) {
        res.send("Error in Code",err);
    }
})


app.get("/admin/districtById/:id", async (req, res) => {
  try {
    const ID = req.params.id;
    const district = await District.findById(ID);

    if (!district) {
      return res.status(404).json({ message: "District not found" });
    }

    res.json({ district });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/admin/district/:id", async (req, res) => {
  try {
    const ID = req.params.id;
    const { DistrictName } = req.body;

    const updatedDistrict = await District.findByIdAndUpdate(
      ID,
      { DistrictName },
      { new: true }
    );

    if (!updatedDistrict) {
      return res.status(404).json({ message: "District not found" });
    }

    res.json({ message: "District updated successfully", updatedDistrict });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ////////////////////  PLACE Schema Structure

const placeShemaStruture = new mongoose.Schema({
    placeName:{
        type: String,
        required: true,
    },
    districtID:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"district_Collection",
        required: true,
    }
});

const Place = new mongoose.model("Place_Collection",placeShemaStruture);

app.post("/admin/place", async (req,res)=>{
    try{
        const { placeName,districtID } = req.body;
        const PlaceToSave = new Place({ placeName,districtID });
        await PlaceToSave.save();
        res.status(201).json({
            message : "Insertion successfull in backend",});
    }
    catch (err){
        console.error(err.message);
        res.status(500).json("Error in backend Insertion")
        
    }
});

app.get("/admin/place", async (req,res)=>{
    try{
        const fetchPlace = await Place.find().populate("districtID","DistrictName");
        res.status(201).json(fetchPlace);
    }
    catch (err){
        console.error("Error in backend fetching(place)",err);
        res.status(500).json(err);
        
    }
});

app.delete("/admin/place/:id", async (req,res)=>{
    try{
        const ID =  req.params.id;
        await Place.findByIdAndDelete(ID);

        const place = await Place.find();
        res.send(place);
    }
    catch (err){
        console.error("Error in deleting place (backend)",err);
        res.status(500).json(err);
        
    }
})

app.put("/admin/place/:id", async (req, res) => {
  try {
    const ID = req.params.id;
    const { placeName } = req.body;

    const updatedPlace = await Place.findByIdAndUpdate(
      ID,
      { placeName },
      { new: true }
    );

    if (!updatedPlace) {
      return res.status(404).json({ message: "Place not found" });
    }

    res.json({ message: "Place updated successfully", updatedPlace });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



// //////////////// CATEGORY Schema Sturture

const categorySchemaStructure = new mongoose.Schema({
    categoryName:{
        type: String,
        required: true,
    }
});

const Category =  mongoose.model("Category_Collection", categorySchemaStructure);


app.post("/admin/Category", async (req,res)=>{
    try{
        const { categoryName } = req.body;
        const category = new Category({ categoryName });
        await category.save();
        res.status(201).send("inserting category in backend successfull")
    }
    catch (err){
        console.error(err.message);
        res.status(500).send("backend error in inserting category",err);
    }
});

app.get("/admin/category", async (req,res)=>{
    try{
        const fetchCategory = await Category.find();
        res.json(fetchCategory);
    }
    catch (err){
        res.status(500).send("error in backend",err)
    }
});

app.delete("/admin/category/:id", async (req,res) =>{
    try{
        const ID = req.params.id;
        await Category.findByIdAndDelete(ID); /// Delete the particular Item
        
        const category = await Category.find();
        res.json(category);
    }
    catch (err) {
        res.send("Error in Code",err);
    }
})


/////////////////////////car category

const carcategorySchemaStructure = new mongoose.Schema({
    carcategoryName:{
        type: String,
        required: true,
    }
});

const CarCategory =  mongoose.model("CarCategory_Collection", carcategorySchemaStructure);

app.post("/admin/CarCategory",async (req,res)=>{
 try{
        const { carcategoryName } = req.body;
        const carcategory = new CarCategory({ carcategoryName });
        await carcategory.save();
        res.status(201).send("inserting car category in backend successfull")
    }
    catch (err){
        console.error(err.message);
        res.status(500).send("backend error in inserting car category",err);
    }
})

app.get("/admin/CarCategory", async (req,res)=>{
    try{
        const fetchCarCategory = await CarCategory.find();
        res.json(fetchCarCategory);
    }
    catch (err){
        res.status(500).send("error in backend",err)
    }
});

app.delete("/admin/CarCategory/:id", async (req,res) =>{
    try{
        const ID = req.params.id;
        await CarCategory.findByIdAndDelete(ID); /// Delete the particular Item
        
        const carcategory = await CarCategory.find();
        res.json(carcategory);
    }
    catch (err) {
        res.send("Error in Code",err);
    }
})

// /////////////////// User Schema

const UserSchemaStructure = new mongoose.Schema({
    UserName:{
        type: String,
        required: true,
    },
    UserEmail:{
        type: String,
        required: true,
    },
    UserPassword:{
        type: String,
        required: true,
    },
    UserContact:{
        type: Number,
        required: true,
    },
    UserDateofbirth:{
        type:Number,
        required:true,
    },
    UserGender:{
        type:String,
        required:true,

    }
});


const User = new mongoose.model("User_collection",UserSchemaStructure);

app.post("/Newsignin", async (req, res) => {
  try {
    const { UserName, UserEmail, UserPassword, UserContact, UserDateofbirth, UserGender } = req.body;

    const user = new User({
      UserName,
      UserEmail,
      UserPassword,  
      UserContact,
      UserDateofbirth,
      UserGender,
    });

    await user.save();
    res.status(201).json("User Insertion Success");
  } catch (err) {
    console.error("Error", err);
    res.status(500).json({ error: err.message });
  }
});


app.post("/Signup", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({
      UserEmail: email,
      UserPassword: password,
    });

    const seller = await Seller.findOne({
      CompanyEmail: email,
      Password: password,
    });

    if (user) {
      return res.status(200).json({
        id: user._id,
        login: "User",
      });
    } else if (seller) {
      return res.status(200).json({
        id: seller._id,
        login: "Seller",
      });
    } else {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }
  } catch (err) {
    console.error("Error in backend login:", err);
    res.status(500).json({ error: err.message });
  }
});






app.get("/User/:id" , async (req,res)=>{
    try{
        const fetchUser = await User.findById(req.params.id)

        if (fetchUser){
            res.send(fetchUser)
        }
        else{
            res.status(402).send({ message: "User not found" });
        }
    }
    catch (err){
        res.status(501).json("Backend Error",err);
    }
});





app.patch("/Menu/profile/:id", async (req,res)=>{
    try{
        const ID = req.params.id;
        const { UserName,UserEmail,UserContact,UserPassword } = req.body;
        const NewUserName = await User.findByIdAndUpdate(ID, 
                            {UserName,UserEmail,UserContact,UserPassword}, 
                            {new: true});
        res.status(201).json(NewUserName);
    }
    catch(err){
        console.error("Backend Error",err);
        res.status(501).json(err);
    }
});




















// /////////////////  Seller Schemas

const sellerSchemaStructure = new  mongoose.Schema({
    CompanyName:{
        type: String,
        required:true,
    },
    CompanyEmail:{
        type:String,
        required:true,
    },
    Password: {
        type: String,
        required: true,
    },
    ContactNumber:{
        type:Number,
        required:true,
    },
    CompanyAddress:{
        type:String,
        required:true,
    },
    companyProof:{
       type:String,
    }
});

const Seller = new mongoose.model("Seller_Collection",sellerSchemaStructure);

app.post("/Sellersign", async (req,res) =>{
    try{
        const seller = new Seller({
          CompanyName: req.body.CompanyName,
          CompanyEmail: req.body.CompanyEmail,
          Password: req.body.Password,
          ContactNumber: req.body.ContactNumber,
          CompanyAddress: req.body.CompanyAddress,
            companyProof: req.body.companyProof,
        });
        
        await seller.save();
        res.status(201).send("Posting sucsessfull in backend");
    }
    catch (err){
        console.error(err.message);
        res.status(500).json("Backend error in posting seller",err);
 
    }
});

app.post("/Signup", async (req, res) => {
  try {
    const { email, password } = req.body;

    const seller = await Seller.findOne({
      CompanyEmail: email,
      Password: password,
    });

    if (seller) {
      return res.status(200).json({
        id: seller._id,
        login: "Seller",
      });
    } 


    
    
    else {
      return res.status(401).json({
        message: "Invalid credentials (backend)",
      });
    }
  } catch (err) {
    console.error("Error in backend login seller:", err);
    res.status(500).json({ error: err.message });
  }
});




///////Product schema/////


const productSchemaStructure = new mongoose.Schema({
  ProductName: {
     type: String,
     required: true
     },

  BrandName:{ 
    type: String,
    required: true
    },

  Description: { 
    type: String,
    required: true
    },

  Category: { 
    type: mongoose.Schema.Types.ObjectId, 
    required: true ,
    ref:"Category_Collection",
    },

    CarCategory: { 
    type: mongoose.Schema.Types.ObjectId, 
    required: true ,
    ref:"CarCategory_Collection",
    },

      Stock:{
    type: Number, 
    required: true 
    },

  Price: { 
    type: Number, 
    required: true 
    },

  Image: { 
    type: String ,
    },

  SellerId:{
    type:mongoose.Schema.Types.ObjectId,
     required: true,
     ref:"Seller_Collection",
  }
});

const Product = new mongoose.model("Product_Collection",productSchemaStructure);



app.post("/AddProduct", upload.single("image"), async (req, res) => {
  try {
    const product = new Product({
      ProductName: req.body.ProductName,
      BrandName: req.body.BrandName,
      Description: req.body.Description,
      Category: req.body.Category,
      CarCategory: req.body.CarCategory, 
      Stock: req.body.Stock,
      SellerId:req.body.SellerId,
      Price: req.body.Price,
      Image: req.file ? "/uploads/" + req.file.filename : null,
    });

    await product.save();
    res.status(201).json({ message: "Product inserted successfully", product });
  } catch (err) {
    console.error("Error:in backend", err);
    res.status(500).json({ error: err.message });
  }
});

  
app.get("/Addproduct",async(req,res)=>{
  try{
    const fetchcategory=await Category.find();
    res.json(fetchcategory);

  }
  catch(err){
    res.status(500).send("error in backend fetchingcategory",err)
  }
});


app.get("/Addproduct", async (req,res)=>{
    try{
        const fetchCarCategory = await CarCategory.find();
        res.json(fetchCarCategory);
    }
    catch (err){
        res.status(500).send("error in fetchingcar backend",err)
    }
});


app.delete("/product/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ message: "Backend error", error: error.message });
  }
});

app.get("/Sellerhome/Home/:sellerId", async (req, res) => {
  try {
    const sellerId = req.params.sellerId;

    const products = await Product.find({ SellerId: sellerId }); 

    res.status(200).json(products);
  } 
  catch (err) {
    res.status(500).json({
      message: "Backend error",
      error: err.message
    });
  }
});


// Serve uploaded images
app.use('/uploads', express.static('uploads'));

// View all products
app.get("/View", async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } 
  catch (err) {
    console.error("Backend error in fetching products:", err);
    res.status(500).json({ 
      message: "Error fetching products", 
      error: err.message 
    });
  }
});




// Get single product by ID
app.get("/View/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id).populate([
      { path: "Category", select: "categoryName" },
      { path: "CarCategory", select: "carcategoryName" }
    ]);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product); 
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});




/////////////////////////////////////////////


app.get("/User", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

///////////////////////////////////////////////////












// Booking Schema
const booking_schema = new mongoose.Schema({
  Date: { type: Date, default: Date.now },
  Amount: { type: Number, default: 0 },
  Discount: { type: Number, default: 0 }, // ✅ discount amount
  ProtectionFee: { type: Number, default: 0 }, // ✅ protection fee
  Total:{ type: Number, default: 0 },
  Status: { type: Number }, // 0 = ongoing, 1 = completed
  User_id: { type: mongoose.Schema.Types.ObjectId, ref: "User_collection" },
});

const Booking = mongoose.model("Booking_collection", booking_schema);

// Cart Schema
const cart_schema = new mongoose.Schema({
  cart_status: { type: String, required: true },
  cart_quantity: { type: Number, required: true },
  product_id: { type: mongoose.Schema.Types.ObjectId, ref: "Product_Collection" },
  Booking_id: { type: mongoose.Schema.Types.ObjectId, ref: "Booking_collection" },
  Selected_size: { type: String }, // optional field, added for completeness
});

const Cart = mongoose.model("Cart_Collection", cart_schema);

// ✅ Add to Cart
app.post("/View", async (req, res) => {
  try {
    const { User_id, cart_status, cart_quantity, product_id, Selected_size, Amount } = req.body;

    let booking = await Booking.findOne({ User_id, Status: 0 });
    if (!booking) {
      booking = new Booking({ User_id, Amount, Status: 0 });
    } else {
      booking.Amount += Amount; // ✅ Correct addition
    }
    await booking.save();

    const cart = new Cart({
      cart_status,
      cart_quantity,
      product_id,
      Booking_id: booking._id,
      Selected_size,
    });
    await cart.save();

    res.status(200).json({ message: "Item added successfully", booking, cart });
  } catch (error) {
    res.status(500).json({ message: "backend error", error: error.message });
  }
});

// ✅ Fetch user cart
app.get("/Cart/:User_id", async (req, res) => {
  try {
    const { UID } = req.params;
    const bookings = await Booking.find({ UID, Status:{$ne:2}  });
    const bookingIDs = bookings.map(b => b._id);

    const cart = await Cart.find({ Booking_id: { $in: bookingIDs } })
  .populate("Booking_id")  // ✅ ensures _id exists inside Booking_id
  .populate("product_id");


    res.status(200).json({ booking: bookings, cart });
  } catch (err) {
    res.status(500).json({ message: "Backend Error", error: err.message });
  }
});

// ✅ Delete item
app.delete("/Cart/:id", async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ message: "Backend error", error: error.message });
  }
});

// ✅ Update Booking Total
app.patch("/Cart/:booking_id", async (req, res) => {
  try {
    const { booking_id } = req.params;
    const { Amount = 0, Discount = 0, ProtectionFee = 0, Total = 0 } = req.body;

    await Booking.findByIdAndUpdate(booking_id, {
      Amount,
      Discount,
      ProtectionFee,
      Total,
    });

    res.status(200).json({
      message: "Booking updated successfully",
      updatedTotal: Total,
    });
  } catch (err) {
    res.status(500).json({ message: "Error updating booking", error: err.message });
  }
});

app.put("/payment/:Booking_ID", async (req, res) => {
  const { Booking_ID } = req.params;
  console.log("Received Booking ID:", Booking_ID);

  try {
    // 1️⃣ Update Booking Status to Delivered
    const updatedBooking = await Booking.findByIdAndUpdate(
      Booking_ID,
      { Status: 2 },
      { new: true }
    );

    if (!updatedBooking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.json({
      message: "Payment successful. Booking updated.",
      booking: updatedBooking
    });

  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error while updating payment status");
  }
});




app.get("/User", async (req,res)=>{
    try{
        const fetchCategory = await Category.find();
        res.json(fetchCategory);
        console.log("yo : ",fetchCategory);
        
    }
    catch (err){
        res.status(500).send("error in backend",err)
    }
});


//////////////////////categoryfetch///////////////////

app.get("/Categories/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const products = await Product.find({ Category: id }).populate([
      { path: "Category", select: "categoryName" },
    ]);

    if (!products || products.length === 0) {
      return res.status(200).json([]);
    }

    res.status(200).json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});




app.get("/Menu/Order/:User_id", async (req, res) => {
  try {
    const { User_id } = req.params;
    console.log("Fetching delivered orders for user:", User_id);

  
    const deliveredBookings = await Booking.find({ User_id, Status: 2 });
    if (deliveredBookings.length === 0) {
      return res.status(200).json({ message: "No delivered bookings found", orders: [] });
    }

  
    const bookingIds = deliveredBookings.map(b => b._id);
    console.log(bookingIds);
    

   
    const deliveredOrders = await Cart.find({  Booking_id: { $in: bookingIds } })
      .populate({
        path: "Booking_id",
        select: "Date  "
      })
      .populate({
        path: "product_id",
        select: "ProductName BrandName  Image Price"
       
      });
       
      
      
    console.log("Delivered Orders:", deliveredOrders);

    res.status(200).json({ message: "Delivered orders fetched", orders: deliveredOrders });

  } catch (err) {
    console.error("Error fetching orders:", err);
    res.status(500).json({ message: "Error fetching orders", error: err.message });
  }
});




/// Purchase Single Product
app.post("/purchase", async (req, res) => {
  try {
    const { User_id, product_id, quantity } = req.body;

    console.log("Incoming Purchase:", req.body);

    // Validation
    if (!User_id || !product_id || !quantity) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Fetch product
    const product = await Product.findById(product_id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const totalAmount = (product.Price || 0) * quantity;

    // Create a booking
    const booking = new Booking({
      User_id,
      product_id,
      quantity,
      Amount: totalAmount,
      Status: 0, 
      Date: new Date()
    });

    await booking.save();

    // Create cart entry 
    const cartEntry = new Cart({
      cart_status: "single-purchase",  
      cart_quantity: quantity,          
      product_id,                       
      Booking_id: booking._id,          
      Selected_size: "Default"          
    });

    await cartEntry.save();

    console.log("Purchase Successful → Booking ID:", booking._id);

    return res.status(200).json({
      message: "Purchase successful",
      booking
    });

  } catch (err) {
    console.error("Purchase error:", err.message);
    return res.status(500).json({
      message: "Server error",
      error: err.message
    });
  }
});





///////////////// complaint collection

const complaintSchema = new mongoose.Schema({
  title:{
      type: String,
      required: true,
  },
  content:{
      type: String,
      required: true,
  },
  date:{
      type: Date,
      required: true,
      default: Date.now
  },
  reply:{
      type: String,
  },
  status:{
      type: Number,
      required:true,
  },
  user_id:{
      type: mongoose.Schema.Types.ObjectId,
      ref:"User_collection",
  },    
});

const Complaint = mongoose.model("Complaint_collection",complaintSchema);

app.post("/complaint", async (req, res) => {
try {
  const { title, content, user_id } = req.body;

  const new_complaint = new Complaint({
    title,
    content,
    user_id,
    status: 0,
    date: new Date(),
    reply: ""
  });

  await new_complaint.save();

  res.status(200).json({
    message: "Complaint submitted successfully",
    complaint: new_complaint,
  });

} catch (err) {
  res.status(500).json({
    message: "Backend Error",
    error: err.message,
  });
}
});

app.get("/admin/complaint", async (req, res) => {
try {
  const complaints = await Complaint.find()
    .populate("user_id", "UserName")  // optional: populate user info
    .sort({ date: -1 });                // newest first

  res.status(200).json({
    message: "All complaints fetched successfully",
    complaints,
  });

} catch (err) {
  res.status(500).json({
    message: "Backend Error",
    error: err.message,
  });
}
});

app.patch("/admin/complaint/:id", async (req, res) => {
try {
  const id = req.params.id;
  const { reply } = req.body;

  const updated = await Complaint.findByIdAndUpdate(
    id,
    { reply, status: 1 },
    { new: true }
  );

  res.json(updated);
} catch (err) {
  res.status(500).json({ message: "Error updating complaint", error: err.message });
}
});

app.get("/complaint/:uid", async (req, res) => {
  try {
      const uid = req.params.uid;

      // Only fetch complaints of this user + replied only
      const reply = await Complaint.find({
          user_id: uid,
          status: 1
      });

      res.status(200).json(reply);
      
  } catch (err) {
      res.status(500).json({ 
          message: "Backend Error", 
          error: err.message 
      });
  }
});






const wishlistSchema = new mongoose.Schema({
  User_ID:{
      type: mongoose.Schema.Types.ObjectId,
      ref:"User_collection",
      required: true
  },
  Product_ID:{
      type : mongoose.Schema.Types.ObjectId,
      ref : "Product_Collection",
      required : true,
  },
});

const Wishlist = mongoose.model("Wishlist_Collection",wishlistSchema);


app.post("/View/Whishlist", async (req,res)=>{
  try{
      const { User_ID,Product_ID } = req.body;
      const wishList = new Wishlist({User_ID,Product_ID });
      await wishList.save();
      res.status(200).json(wishList);
  }
  catch (error) {
      res.status(500).json({messaage: "Backend Error",error:error.messaage})
      
  }
});

app.get("/Menu/Whishlist/:User_ID", async (req, res) => {
  try {
    const { User_ID } = req.params;

    const wish = await Wishlist.find({ User_ID })
      .populate({
        path: "Product_ID",
       select:"ProductName BrandName Price Image"
      });

    res.status(200).json(wish);
  } catch (err) {
    res.status(500).json({
      message: "Backend Error",
      error: err.message
    });
  }
});


app.delete("/Menu/Whishlist/:id", async (req,res)=>{
  try{
      await Wishlist.findByIdAndDelete(req.params.id);
      res.status(200).json({ message: "Deleted"});
      
  }
  catch (error){
      res.status(500).json({ message: "Backend Error",error:error.message})
  }
});

app.post("/Menu/Whishlist/add_to_cart/:id", async (req, res) => {
  try {
    // 1️⃣ Find the wishlist item
    const wishItem = await Wishlist.findById(req.params.id).populate("Product_ID");

    if (!wishItem) {
      return res.status(404).json({ message: "Wishlist item not found" });
    }

    // 2️⃣ Create a booking entry
    const booking = new Booking({
      User_id: wishItem.User_ID,
      Amount: wishItem.Product_ID.Price, // use product price
      Status: "Pending",
    });
    await booking.save();

    // 3️⃣ Create a cart entry
    const cartItem = new Cart({
      cart_status: "active",
      cart_quantity: 1,
      product_id: wishItem.Product_ID._id,
      Booking_id: booking._id,
    });
    await cartItem.save();

    // 4️⃣ Remove from wishlist (optional)
    await Wishlist.findByIdAndDelete(req.params.id);

    // 5️⃣ Respond
    res.status(200).json({
      message: "Moved from wishlist to cart successfully",
      booking,
      cartItem,
    });
  } catch (err) {
    console.error("Backend Error (Add to Cart):", err);
    res.status(500).json({ message: "Backend Error", error: err.message });
  }
});