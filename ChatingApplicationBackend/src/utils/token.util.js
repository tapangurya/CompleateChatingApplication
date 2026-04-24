const jwt = require("jsonwebtoken");

class TokenUtil {
  createAuthTokens(user) {
    const accessToken = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET || "access_secret",
      { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
    );

    const refreshToken = jwt.sign(
      { id: user._id },
      process.env.JWT_REFRESH_SECRET || "refresh_secret",
      { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || "7d" }
    );

    return { accessToken, refreshToken };
  }
}

module.exports = new TokenUtil();
