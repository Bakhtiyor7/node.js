// middlewares/catchAsync.js
//
// Wraps async controller functions so you never need try/catch in controllers.
//
// Without this wrapper every async controller needs:
//   async (req, res, next) => { try { ... } catch (err) { next(err) } }
//
// With this wrapper:
//   export const getUser = catchAsync(async (req, res) => { ... })
//   Any thrown error or rejected promise is automatically forwarded to next(err),
//   which lands in the global error handler (middlewares/errorHandler.js).

const catchAsync = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export default catchAsync;
