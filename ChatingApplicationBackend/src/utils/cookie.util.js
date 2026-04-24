class CookieUtil {
  setAuthCookies(res, tokens) {
    const { accessToken, refreshToken } = tokens;

    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
    };

    res.cookie("accessToken", accessToken, {
      ...cookieOptions,
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });

    res.cookie("refreshToken", refreshToken, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });
  }

  clearAuthCookies(res) {
    res.clearCookie("accessToken");
    res.clearCookie("refreshToken");
  }
}

module.exports = new CookieUtil();
