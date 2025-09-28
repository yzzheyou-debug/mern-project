const router = require("express").Router();
const registerValidation = require("../validation").registerValidation;
const loginValidation = require("../validation").loginValidation;
const menuValidation = require("../validation").menuValidation;
const User = require("../models").user;
const jwt = require("jsonwebtoken");

router.use((req, res, next) => {
  console.log("認証に関するリクエストを受け付けいます");
  next();
});

router.get("/testAPI", (req, res) => {
  return res.send("连接到了apich测试中");
});

router.post("/register", async (req, res) => {
  //データが仕様に合っているか確認する
  let { error } = registerValidation(req.body);
  console.log(error);
  if (error) {
    return res.status(400).send(error.details[0].message);
  }

  //メールアドレスが登録されているかを確認する
  const emailExist = await User.findOne({ email: req.body.email });
  if (emailExist) return res.status(400).send("メールアドレスが登録されました");

  const { username, email, password, role } = req.body;
  const newUser = new User({ username, email, password, role });
  try {
    let savedUser = await newUser.save();
    return res.send({
      msg: "登録成功",
      savedUser,
    });
  } catch (e) {
    return res.status(500).send("何らかの原因で登録失敗");
  }
});

router.post("/login", async (req, res) => {
  //データが仕様に合っているか確認する
  let { error } = loginValidation(req.body);
  if (error) {
    return res.status(400).send(error.details[0].message);
  }

  //メールアドレスが登録されているかを確認する
  const foundUser = await User.findOne({ email: req.body.email });
  if (!foundUser)
    return res.status(401).send("メールアドレスがまだ登録されていません");

  foundUser.comparePassword(req.body.password, (err, isMatch) => {
    if (err) {
      console.log(err);
      return res.status(500).send(err);
    }
    if (isMatch) {
      //json web tokenを生成する
      const tokenObject = { _id: foundUser._id, email: foundUser.email };
      const token = jwt.sign(tokenObject, process.env.PASSPORT_SECRET);
      return res.send({
        message: "ログイン成功",
        token: "JWT " + token,
        user: foundUser,
      });
    } else {
      return res.status(401).send("パスワードが間違っています");
    }
  });
});

module.exports = router;
