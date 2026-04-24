const catchAsync = require("../utils/catchAsync.js");
const authService = require("../service/auth.service.js");
const baseResponse = require("../utils/response.base.js");

class AuthController {

  register = catchAsync.handle(async (req, res) => {
    const { name, email, password } = req.body;
    const user = await authService.register(name, email, password);
    return baseResponse.created(res, "Verify your account to complete registration", {
      id: user._id,
      name: user.name,
      email: user.email,
    });
  });


  login = catchAsync.handle(async (req, res) => {
    const { email, password } = req.body;
    const userAgent = req.get("User-Agent");
    const ip = req.ip;
    const result = await authService.login(email, password, res, userAgent, ip);
    return baseResponse.success(res, "Login successful", {
      id: result.user._id,
      name: result.user.name,
      email: result.user.email,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
    });
  });




  logout = catchAsync.handle(async (req, res) => {
    const { refreshToken } = req.body;
    await authService.logout(res, refreshToken);
    return baseResponse.success(res, "Logged out successfully");
  });



  getProfile = catchAsync.handle(async (req, res) => {
    return baseResponse.success(res, "Profile fetched successfully", req.user);
  });

  verifyEmail = catchAsync.handle(async (req, res) => {
    const { email, otp } = req.body;
    const userAgent = req.get("User-Agent");
    const ip = req.ip;
    const result = await authService.verifyEmail(email, otp, res, userAgent, ip);
    return baseResponse.success(res, "Email verified and logged in successfully", {
      id: result.user._id,
      name: result.user.name,
      email: result.user.email,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
    });
  });





  refreshToken = catchAsync.handle(async (req, res) => {
    const { refreshToken } = req.body;
    const result = await authService.refreshToken(refreshToken);
    return baseResponse.success(res, "Refresh token successful", {
      id: result.user._id,
      name: result.user.name,
      email: result.user.email,
    });
  });

  verifyOtp = catchAsync.handle(async (req, res) => {
    const { email, otp } = req.body;
    await authService.verifyOtp(email, otp);
    return baseResponse.success(res, "OTP verified successfully");
  });

  resendOtp = catchAsync.handle(async (req, res) => {
    const { email, purpose } = req.body;
    await authService.resendOtp(email, purpose);
    return baseResponse.success(res, "OTP sent successfully");
  });


  forgotPassword = catchAsync.handle(async (req, res) => {
    const { email } = req.body;
    await authService.forgotPassword(email);
    return baseResponse.success(res, "OTP sent successfully");
  });

  resetPassword = catchAsync.handle(async (req, res) => {
    const { email, otp, password } = req.body;
    await authService.resetPassword(email, otp, password);
    return baseResponse.success(res, "Password reset successfully");
  });



}

module.exports = new AuthController();