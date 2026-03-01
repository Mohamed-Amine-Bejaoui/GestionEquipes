const router = require("express").Router();

const Product = require("../models/ProduitM");

router.post("/AddProduct", async (req, res) => {
  try {
    const { name, price, description, inStock } = req.body;

    if (!name || price == null || inStock == null) {
      return res.status(400).json({
        status: "notok",
        msg: "Please enter all required data",
      });
    }

    const existingProduct = await Product.findOne({ name });
    if (existingProduct) {
      return res.status(400).json({
        status: "notokname",
        msg: "Product name already exists",
      });
    }

    const newProduct = new Product({
      name,
      price,
      description,
      inStock
    });

    const savedProduct = await newProduct.save();

    res.status(200).json({
      status: "ok",
      msg: "Successfully registered",
      newProduct: savedProduct
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      status: "error",
      msg: "Internal server error",
    });
  }
});
router.get("/GetProducts", async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json({
        status: "ok",
        products
    });
    } catch (err) {
    console.error(err);
    res.status(500).json({
        status: "error",
        msg: "Internal server error",
    });
    }
});
router.delete("/DeleteProduct/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const deletedProduct = await Product.findByIdAndDelete(id);
        if (!deletedProduct) {
            return res.status(404).json({
                status: "notok",
                msg: "Product not found",
            });
        }
        res.status(200).json({
            status: "ok",
            msg: "Product deleted successfully",
            deletedProduct
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            status: "error",
            msg: "Internal server error",

        });
    }
});
router.put("/UpdateProduct/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { name, price, description, inStock } = req.body;
        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            { name, price, description, inStock },
            { new: true }
        );
        if (!updatedProduct) {
            return res.status(404).json({  
                status: "notok",
                msg: "Product not found",
            });
        }
        res.status(200).json({
            status: "ok",
            msg: "Product updated successfully",
            updatedProduct
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            status: "error",
            msg: "Internal server error",
        });
    }
});
            
module.exports = router;
