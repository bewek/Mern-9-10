import { Router } from "express";
import {
  getAllUsersHandler,
  loginHandler,
  registerHandler,
} from "@controllers/auth.controller";

const router = Router();

router.post("/login", loginHandler);

router.post("/register", registerHandler);
router.get("/users", getAllUsersHandler);

export default router;
