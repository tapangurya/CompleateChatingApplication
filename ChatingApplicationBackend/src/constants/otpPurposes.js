const OTP_PURPOSES = {
  EMAIL_VERIFICATION: "email-verification",
  PASSWORD_RESET: "password-reset",
  OTP_VERIFICATION: "otp-verification",
};

module.exports = {
  OTP_PURPOSES,
  OTP_PURPOSES_LIST: Object.values(OTP_PURPOSES),
};
