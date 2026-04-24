class ResponseBase {
  constructor() {
    if (ResponseBase._instance) {
      return ResponseBase._instance;
    }

    ResponseBase._instance = this;
  }

  static getInstance() {
    if (!ResponseBase._instance) {
      ResponseBase._instance = new ResponseBase();
    }
    return ResponseBase._instance;
  }

  success(res, message = "Success", data = null, meta = null) {
    return res.status(200).json({
      success: true,
      message,
      data,
      meta,
    });
  }

  created(res, message = "Created successfully", data = null) {
    return res.status(201).json({
      success: true,
      message,
      data,
    });
  }

  badRequest(res, message = "Bad request") {
    return res.status(400).json({
      success: false,
      message,
    });
  }

  unauthorized(res, message = "Unauthorized") {
    return res.status(401).json({
      success: false,
      message,
    });
  }

  forbidden(res, message = "Forbidden") {
    return res.status(403).json({
      success: false,
      message,
    });
  }

  notFound(res, message = "Not found") {
    return res.status(404).json({
      success: false,
      message,
    });
  }

  serverError(res, message = "Internal server error") {
    return res.status(500).json({
      success: false,
      message,
    });
  }
}

/** @type {ResponseBase} */
const baseResponse = ResponseBase.getInstance();

module.exports = baseResponse;
