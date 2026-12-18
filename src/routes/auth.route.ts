import { Router } from "express";
import {
  getAllUsersHandler,
  loginHandler,
  registerHandler,
} from "@controllers/auth.controller";
import validateBody from "@/middleware/validateBody.middleware";
import {
  loginValidation,
  registerValidation,
} from "@/validations/auth.validation";

const router = Router();

router.post("/login", validateBody(loginValidation), loginHandler);

router.post("/register", validateBody(registerValidation), registerHandler);
router.get("/users", getAllUsersHandler);

export default router;
