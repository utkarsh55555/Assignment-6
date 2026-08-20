module.exports = {
  bodyValidation: (schema) => (req, res, next) => {
    const { error, value } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }
    req.body = value;
    next();
  },
  queryValidation: (schema) => (req, res, next) => {
    const { error, value } = schema.validate(req.query);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }
    req.query = value;
    next();
  },
  paramsValidation: (schema) => (req, res, next) => {
    console.log("Params validation called with:", req.params);
    const { error, value } = schema.validate(req.params);
    if (error) {
      console.log("Validation error:", error.details[0].message);
      return res.status(400).json({ error: error.details[0].message });
    }
    req.params = value;
    console.log("Validation passed, calling next()");
    next();
  }
};