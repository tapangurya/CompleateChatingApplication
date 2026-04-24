const bcrypt = require("bcryptjs");
const otpService = require("./otp.service");
const sessionService = require("./session.service");
const AppError = require("../utils/appError");
const userRepository = require("../repository/user.repository");
const tokenUtil = require("../utils/token.util");
const cookieUtil = require("../utils/cookie.util");

const emailService = require("./email.service");
const { OTP_PURPOSES } = require("../constants/otpPurposes");


class AuthService {
  register = async (name, email, password) => {
    const existingUser = await userRepository.findByEmail(email);
    if (existingUser) {
      throw new AppError("Email already in use", 400);
    }

    const user = await userRepository.create({
      name,
      email,
      password,
    });

    // Generate OTP for email verification
    const otp = await otpService.generateOtp(email, OTP_PURPOSES.EMAIL_VERIFICATION);

    // Send OTP email
    await emailService.sendOtpEmail(email, otp, OTP_PURPOSES.EMAIL_VERIFICATION);


    return user;
  };


  login = async (email, password, res, userAgent, ip) => {
    const user = await userRepository.findByEmail(email);

    if (!user || !(await user.correctPassword(password, user.password))) {
      throw new AppError("Invalid email or password", 401);
    }

    if (user.mustResetPassword) {
      throw new AppError("Password reset initiated. Please complete the password reset process.", 403);
    }


    const tokens = tokenUtil.createAuthTokens(user);

    await sessionService.createSession(
      user._id,
      tokens.refreshToken,
      userAgent,
      ip
    );

    cookieUtil.setAuthCookies(res, tokens);

    return {
      user: user.toObject(),
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    };
  };

  logout = async (res, refreshToken) => {
    await sessionService.invalidateSession(refreshToken);
    cookieUtil.clearAuthCookies(res);
  };

  verifyEmail = async (email, code, res, userAgent, ip) => {
    const isOtpValid = await otpService.verifyOtp(email, code, OTP_PURPOSES.EMAIL_VERIFICATION);

    if (!isOtpValid) {
      throw new AppError("Invalid or expired OTP", 400);
    }

    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new AppError("User not found", 404);
    }

    user.isEmailVerified = true;
    await user.save();

    // Generate tokens and create session after verification
    const tokens = tokenUtil.createAuthTokens(user);
    await sessionService.createSession(
      user._id,
      tokens.refreshToken,
      userAgent,
      ip
    );

    cookieUtil.setAuthCookies(res, tokens);

    return {
      user: user.toObject(),
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    };
  };



  refreshToken = async (refreshToken) => {
    const session = await sessionService.verifySession(refreshToken);
    if (!session) {
      throw new AppError("Invalid refresh token", 401);
    }

    const user = await userRepository.findById(session.user);
    if (!user) {
      throw new AppError("User not found", 404);
    }

    const tokens = tokenUtil.createAuthTokens(user);
    await sessionService.updateSession(refreshToken, tokens.refreshToken);

    return { user: user.toObject(), accessToken: tokens.accessToken, refreshToken: tokens.refreshToken }  ;
  };
  
  verifyOtp = async (email, otp) => {
    const isOtpValid = await otpService.verifyOtp(email, otp, OTP_PURPOSES.OTP_VERIFICATION);

    if (!isOtpValid) {
      throw new AppError("Invalid or expired OTP", 400);
    }
    return true;
  };

  resendOtp = async (email, purpose) => {
    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new AppError("User not found", 404);
    }

    const effectivePurpose = purpose || (user.isEmailVerified ? OTP_PURPOSES.OTP_VERIFICATION : OTP_PURPOSES.EMAIL_VERIFICATION);
    const otp = await otpService.generateOtp(email, effectivePurpose);
    await emailService.sendOtpEmail(email, otp, effectivePurpose);
  };




  forgotPassword = async (email) => {
    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new AppError("User not found", 404);
    }

    const otp = await otpService.generateOtp(email, OTP_PURPOSES.PASSWORD_RESET);
    await emailService.sendOtpEmail(email, otp, OTP_PURPOSES.PASSWORD_RESET);

    // Lock user out of login with old password
    user.mustResetPassword = true;
    await user.save();
  };


  resetPassword = async (email, otp, newPassword) => {
    const isOtpValid = await otpService.verifyOtp(email, otp, OTP_PURPOSES.PASSWORD_RESET);

    if (!isOtpValid) {
      throw new AppError("Invalid or expired OTP", 400);
    }

    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new AppError("User not found", 404);
    }

    user.password = newPassword;
    user.mustResetPassword = false; // Clear the lockout flag
    await user.save();
  };


}



module.exports = new AuthService();