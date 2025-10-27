import { Router } from "express";
import {
    getAllUsers,
    getCurrentUser,
    loginUser,
    logoutUser,
    refreshAccessToken,
    refreshCSRFToken,
    registerUser,
    verifyByOtp,
    verifyEmailByToken
} from "../controllers/user.controller";
import { authorizedAdmin, verifyJWT } from "../middleware/auth.middleware";
import { verifyCSRFToken } from "../middleware/csrf.middleware";

const router = Router();

router.post("/auth/register", registerUser);
router.post("/auth/verify-email/:token", verifyEmailByToken);

router.post("/auth/login", loginUser);
router.post("/auth/verify-otp", verifyByOtp);

router.post("/auth/logout", verifyCSRFToken, logoutUser);

router.post("/auth/refresh", refreshAccessToken);

router.get("/users/me", verifyJWT, getCurrentUser);

router.post("/csrf/refresh", verifyJWT, refreshCSRFToken);

router.get("/admin/users", verifyJWT, authorizedAdmin, getAllUsers);

export default router;