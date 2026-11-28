import { Router } from "express";
import AuthMiddleware from "../middleware/auth.middleware.js";

// service routes here
const router = Router();

import { Get, Add, Update, Delete, ChangeSequence } from "../controller/service.controller.js";


router.get('/', Get);

router.post('/', AuthMiddleware, Add);

router.put('/', AuthMiddleware, Update);

router.delete('/', AuthMiddleware, Delete);

router.post('/change_sequence', AuthMiddleware, ChangeSequence);

export default router;