const userRepository = require("../repository/user.repository");
const AppError = require("../utils/appError");

class UserService {
  getProfile = async (userId) => {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw new AppError("User not found", 404);
    }
    return user;
  };

  updateProfile = async (userId, updateData) => {
    // Prevent updating sensitive fields
    const filteredUpdateData = { ...updateData };
    delete filteredUpdateData.password;
    delete filteredUpdateData.role;
    delete filteredUpdateData.isEmailVerified;

    const user = await userRepository.update(userId, filteredUpdateData);
    if (!user) {
      throw new AppError("User not found", 404);
    }
    return user;
  };

  deleteProfile = async (userId) => {
    // Implement soft delete or hard delete as per requirements
    // For now, let's assume hard delete if requested, or just a placeholder
    const user = await userRepository.findById(userId);
    if (!user) {
      throw new AppError("User not found", 404);
    }
    await user.deleteOne();
    return true;
  };
}

module.exports = new UserService();
