const catchAsync = require("../utils/catchAsync.js");

const HTTP_METHODS = [
  "get",
  "post",
  "put",
  "patch",
  "delete",
  "options",
  "head",
  "all",
];

class RouterWrapper {
  static wrap(router) {
    for (const method of HTTP_METHODS) {
      if (!router[method]) continue;

      const original = router[method].bind(router);

      router[method] = (path, ...handlers) => {
        const flatHandlers = handlers.flat();

        if (flatHandlers.length === 0) {
          return original(path);
        }

        const wrappedHandlers = flatHandlers.map((handler, index) => {
          const isLast = index === flatHandlers.length - 1;

          if (typeof handler !== "function") return handler;

          return isLast ? catchAsync.handle(handler) : handler;
        });

        return original(path, ...wrappedHandlers);
      };
    }

    return router;
  }
}

module.exports = RouterWrapper;
