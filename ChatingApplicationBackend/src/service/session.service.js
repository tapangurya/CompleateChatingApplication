const Session = require("../models/session.model");

class SessionService {
  async createSession(userId, refreshToken, userAgent, ip) {
    return await Session.create({
      userId,
      refreshToken,
      userAgent,
      ip,
    });
  }

  async invalidateSession(refreshToken) {
    return await Session.findOneAndUpdate(
      { refreshToken },
      { isValid: false },
      { new: true }
    );
  }

  async findSession(refreshToken) {
    return await Session.findOne({ refreshToken, isValid: true });
  }
}

module.exports = new SessionService();
