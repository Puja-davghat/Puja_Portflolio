const { errorResponse } = require('../utils/apiResponse');

const validate = (schema) => (req, res, next) => {
  try {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      const issueMessages = parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join(', ');
      return errorResponse(res, `Validation Error: ${issueMessages}`, 400, parsed.error.flatten());
    }
    req.body = parsed.data;
    next();
  } catch (err) {
    return errorResponse(res, 'Invalid request payload', 400);
  }
};

module.exports = { validate };
