const Joi = require("joi");

const registerValidation = (data) => {
  const schema = Joi.object({
    username: Joi.string().min(3).max(25).required(),
    email: Joi.string().min(6).max(50).required().email(),
    password: Joi.string().min(6).max(255).required(),
    role: Joi.string().required().valid("Customer", "Supplyer"),
  });
  return schema.validate(data);
};

const loginValidation = (data) => {
  const schema = Joi.object({
    email: Joi.string().min(6).max(50).required().email(),
    password: Joi.string().min(6).max(255).required(),
  });
  return schema.validate(data);
};

const menuValidation = (data) => {
  const schema = Joi.object({
    tittle: Joi.string().required(),
    description: Joi.string().min(20).required(),
    price: Joi.number().required(),
  });
  return schema.validate(data);
};

module.exports.registerValidation = registerValidation;
module.exports.menuValidation = menuValidation;
module.exports.loginValidation = loginValidation;

// const Joi = require("joi");

// const registerValidation = (data) => {
//   const schema = Joi.object({
//     username: Joi.string().min(3).max(25).required().messages({
//       "string.base": "ユーザー名は文字列でなければなりません。",
//       "string.min": "ユーザー名は少なくとも3文字以上でなければなりません。",
//       "string.max": "ユーザー名は25文字以内でなければなりません。",
//       "any.required": "ユーザー名は必須項目です。",
//     }),
//     email: Joi.string().min(6).max(50).required().email().messages({
//       "string.base": "メールアドレスは文字列でなければなりません。",
//       "string.min": "メールアドレスは少なくとも6文字以上でなければなりません。",
//       "string.max": "メールアドレスは50文字以内でなければなりません。",
//       "string.email": "有効なメールアドレスを入力してください。",
//       "any.required": "メールアドレスは必須項目です。",
//     }),
//     password: Joi.string().min(6).max(255).required().messages({
//       "string.base": "パスワードは文字列でなければなりません。",
//       "string.min": "パスワードは少なくとも6文字以上でなければなりません。",
//       "string.max": "パスワードは255文字以内でなければなりません。",
//       "any.required": "パスワードは必須項目です。",
//     }),
//     role: Joi.string().required().valid("Customer", "Supplyer").messages({
//       "string.base": "役割は文字列でなければなりません。",
//       "any.required": "役割は必須項目です。",
//       "any.only":
//         "役割は「Customer」または「Supplyer」のいずれかでなければなりません。",
//     }),
//   });
//   return schema.validate(data);
// };
// module.exports.registerValidation = registerValidation;
// // module.exports.menuValidation = menuValidation;
// // module.exports.loginValidation = loginValidation;
