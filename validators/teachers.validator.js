const {body, validationResult } = require('express-validator')

const teacherAddValidation = [
  body('f_name')
  .exists()
  .isEmpty()
  .isLength({min: 3})
  .withMessage('This is required and must be more than 3 chars'),
  body('m_names')
  .optional()
  .isLength({min: 3})
  .withMessage('This is required and must be more than 3 chars'),
  body('l_name')
  .exists()
  .isLength({min: 3})
  .withMessage('This is required and must be more than 3 chars'),
  body('phone_number')
  .exists()
  .isInt({min: 9, max: 9})
  .withMessage('This is required and must be exactly 9 digits'),
  body('salary')
  .isInt()
  .withMessage('This is required and must be an Integer'),
]




const teacherEditValidation = [
  body('f_name')
  .optional()
  .isLength({min: 3})
  .withMessage('This is required and must be more than 3 chars'),
  body('m_names')
  .optional()
  .isLength({min: 3})
  .withMessage('This is required and must be more than 3 chars'),
  body('l_name')
  .optional()
  .isLength({min: 3})
  .withMessage('This is required and must be more than 3 chars'),
  body('phone_number')
  .optional()
  .isInt({min: 9, max: 9})
  .withMessage('This must be an Integer')
]

module.exports = {
  teacherAddValidation,
  teacherEditValidation
}
