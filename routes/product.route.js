import express from 'express';
const router = express.Router();

import {productController} from "../controllers/product.controller.js";
import isAdmin from "../middlewares/auth.middleware.js";

router.post("/create-product",isAdmin,productController);

export default router;