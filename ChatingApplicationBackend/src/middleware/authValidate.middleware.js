const joi = require("joi");
class authValidate {
  signupValidate = (req, res, next) => {
    const schema = joi.object({
      name: joi.string().min(2).max(30).required(),
      email: joi.string().email().required(),
      password: joi.string().min(6).regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z0-9!@#$%^&*]{6,30}$/).message("Password must contain at least one lowercase letter, one uppercase letter, and one digit").required(),
    });

    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }
    next();
  };

  loginValidate = (req, res, next) => {
    const schema = joi.object({
      email: joi.string().email().required(),
      password: joi.string().min(6).regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z0-9!@#$%^&*]{6,30}$/).message("Password must contain at least one lowercase letter, one uppercase letter, and one digit").required(),

    });

    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }
    next();
  };
  logoutValidate = (req, res, next) => {
    const schema = joi.object({
      refreshToken: joi.string().required(),
    });

    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }
    next();
  };
  verifyEmailValidate = (req, res, next) => {
    const schema = joi.object({
      email: joi.string().email().required(),
      otp: joi.string().required(),
    });

    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }
    next();
  };
  refreshTokenValidate = (req, res, next) => {
    const schema = joi.object({
      refreshToken: joi.string().required(),
    });

    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }
    next();
  };
  verifyOtpValidate = (req, res, next) => {
    const schema = joi.object({
      email: joi.string().email().required(),
      otp: joi.string().required(),
    });

    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }
    next();
  };
  resendOtpValidate = (req, res, next) => {
    const schema = joi.object({
      email: joi.string().email().required(),
      purpose: joi.string().optional(),
    });


    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }
    next();
  };
  forgotPasswordValidate = (req, res, next) => {
    const schema = joi.object({
      email: joi.string().email().required(),
    });

    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }
    next();
  };
  resetPasswordValidate = (req, res, next) => {
    const schema = joi.object({
      email: joi.string().email().required(),
      otp: joi.string().required(),
      password: joi.string().min(6).regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z0-9!@#$%^&*]{6,30}$/).message("Password must contain at least one lowercase letter, one uppercase letter, and one digit").required(),

    });

    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }
    next();
  };
}


module.exports = new authValidate();