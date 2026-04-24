const catchAsync = require("../utils/catchAsync");
const userService = require("../service/user.service");
const baseResponse = require("../utils/response.base");



class UserController {
  getProfile = catchAsync.handle(async (req, res) => {
    const user = await userService.getProfile(req.user._id);
    if (!user) {
      return baseResponse.notFound(res, "User not found");
    }
    return baseResponse.success(res, "Profile fetched successfully", user);
  });



  updateProfile = catchAsync.handle(async (req, res) => {
    const user = await userService.updateProfile(req.user._id, req.body);
    if (!user) {
      return baseResponse.notFound(res, "User not found");
    }
    return baseResponse.success(res, "Profile updated successfully", user);
  });



  deleteProfile = catchAsync.handle(async (req, res) => {
    await userService.deleteProfile(req.user._id);
    if (!user) {
      return baseResponse.notFound(res, "User not found");
    }
    return baseResponse.success(res, "Profile deleted successfully");
  });


}

module.exports = new UserController();
