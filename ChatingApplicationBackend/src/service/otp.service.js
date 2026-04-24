const crypto = require("crypto");
const Otp = require("../models/otp.model");
const parseDuration = require("../utils/parseDuration");

class OtpService {
  /**
   * Generate a new 6-digit OTP
   * @param {string} identifier - e.g., email or phone
   * @param {string} purpose - e.g., 'email-verification'
   * @returns {Promise<string>}
   */
  generateOtp = async (identifier, purpose) => {
    const code = crypto.randomInt(100000, 999999).toString();
    const expiryTime = process.env.OTP_EXPIRY_TIME || "10m";
    const expiresAt = new Date(Date.now() + parseDuration.handle(expiryTime));


    console.log(`Generating OTP for ${identifier} (${purpose}), expires at: ${expiresAt}`);


    // Invalidate all previous OTPs for this identifier + purpose
    await Otp.updateMany(
      {
        identifier,
        purpose,
        verified: false,
      },
      {
        verified: true,
      }
    );

    // Create new OTP
    await Otp.create({
      identifier,
      code,
      purpose,
      expiresAt,
    });

    return code;
  };

  /**
   * Verify an OTP
   * @param {string} identifier
   * @param {string} code
   * @param {string} purpose
   * @returns {Promise<boolean>}
   */
  verifyOtp = async (identifier, code, purpose) => {
    console.log(`Verifying OTP for ${identifier} (purpose: ${purpose})`);


    const otp = await Otp.findOne({
      identifier,
      code,
      purpose,
      verified: false,
      expiresAt: {
        $gt: new Date(),
      },
    });

    console.log("OTP Found:", otp ? "Yes" : "No");

    if (!otp) {
      return false;
    }

    // Mark as verified
    otp.verified = true;
    await otp.save();

    return true;
  };
}

module.exports = new OtpService();
