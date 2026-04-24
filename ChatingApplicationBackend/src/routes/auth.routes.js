const { Router } = require("express");

const authController = require("../controller/auth.controller");
const authValidate = require("../middleware/authValidate.middleware"); // File doesn't exist yet

const router = Router();

module.exports = router;

// ================= Auth Routes =================
router.post("/register", authValidate.signupValidate, authController.register);
router.post("/login", authValidate.loginValidate, authController.login);
router.post("/logout",authValidate.logoutValidate,  authController.logout); 
router.post("/verify-email",authValidate.verifyEmailValidate,  authController.verifyEmail);
router.post("/refresh-token",authValidate.refreshTokenValidate,  authController.refreshToken);
router.post("/verify-otp",authValidate.verifyOtpValidate,  authController.verifyOtp);
router.post("/resend-otp",authValidate.resendOtpValidate,  authController.resendOtp);
router.post("/forgot-password", authValidate.forgotPasswordValidate, authController.forgotPassword);
router.post("/reset-password", authValidate.resetPasswordValidate, authController.resetPassword);



module.exports = router;