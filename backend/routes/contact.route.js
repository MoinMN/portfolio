import { Router } from "express";
// contact routes here
const router = Router();


import { Get, Delete, Add } from "../controller/contact.controller.js";
import AuthMiddleware from "../middleware/auth.middleware.js";


router.get('/', AuthMiddleware, Get);

router.delete('/', AuthMiddleware, Delete);

router.post('/', Add);


export default router;