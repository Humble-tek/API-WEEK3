const joi = require("joi");

const validateTodoPatch = (req, res, next) => {
  const schema = joi.object({
    completed: joi.boolean().required() // must be provided and must be boolean
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  next();
};

module.exports = validateTodoPatch;
