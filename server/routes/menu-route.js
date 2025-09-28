const router = require("express").Router();
const Menu = require("../models").menu;
const menuValidation = require("../validation").menuValidation;

router.use((req, res, next) => {
  console.log("menu router is accepting a request");
  next();
});
//get all menu
router.get("/", async (req, res) => {
  let limit = 5;
  let skip = parseInt(req.query.skip);
  try {
    let menuFound = await Menu.find({})
      .populate("supplyer", ["username", "email"])
      .skip(skip)
      .limit(limit)
      .exec();
    return res.send(menuFound);
  } catch (e) {
    return res.status(500).send(e);
  }
});
//メニュー IDでメニューを探す
router.get("/:_id", async (req, res) => {
  try {
    let { _id } = req.params;
    let foundMenu = await Menu.findOne({ _id })
      .populate("supplyer", ["username", "email"])
      .exec();
    return res.send(foundMenu);
  } catch (e) {
    return res.status(500).send(e);
  }
});
//メニュー 名前でメニューを探す
router.get("/findByName/:name", async (req, res) => {
  try {
    let { name } = req.params;
    let foundMenu = await Menu.find({ tittle: name })
      .populate("supplyer", ["username", "email"])
      .exec();
    return res.send(foundMenu);
  } catch (e) {
    return res.status(500).send(e);
  }
});
//customer IDでカスタマが登録したメニューを探す
router.get("/customer/:_customer_id", async (req, res) => {
  let { _customer_id } = req.params;
  let menuFound = await Menu.find({ customer: _customer_id })
    .populate("supplyer", ["username", "email"])
    .exec();
  return res.send(menuFound);
});

//supplyerIDでsupplyerが創建したメニューを探す
router.get("/supplyer/:_supplyer_id", async (req, res) => {
  let { _supplyer_id } = req.params;
  let menuFound = await Menu.find({
    supplyer: _supplyer_id,
  })
    .populate("supplyer", ["username", "email"])
    .exec();
  return res.send(menuFound);
});

//メニューの更新
router.patch("/:_id", async (req, res) => {
  //データが仕様に合っているか確認する
  let { error } = menuValidation(req.body);
  if (error) {
    return res.status(400).send(error.details[0].message);
  }
  //メニューの存在を確認する
  let { _id } = req.params;
  try {
    let foundMenu = await Menu.findOne({ _id }).exec();
    if (!foundMenu) {
      return res.status(400).send("メニューが存在していない");
    }
    //更新するには、該当メニューのクリエイターを認証する
    if (req.user._id == foundMenu.supplyer) {
      console.log(req.user_id);
      console.log(foundMenu.supplyer);
      let menuUpdate = await Menu.findOneAndUpdate({ _id }, req.body, {
        new: true,
        runValidators: true,
      });
      return res.send({ message: "メニューが更新されました", menuUpdate });
    } else {
      res
        .status(403)
        .send("該当メニューのクリエイターしかメニューを更新できない");
    }
  } catch (e) {
    return res.status(500).send(e);
  }
});
//メニューの削除
router.delete("/:_id", async (req, res) => {
  let { _id } = req.params;
  try {
    let foundMenu = await Menu.findOne({ _id }).exec();
    if (!foundMenu) {
      return res.status(400).send("メニューが存在していない");
    }
    //削除するには、該当メニューのクリエイターを認証する
    if (req.user._id == foundMenu.supplyer) {
      await Menu.deleteOne({ _id }).exec();
      return res.send("メニューが削除されました");
    } else {
      res
        .status(403)
        .send("該当メニューのクリエイターしかメニューを削除できない");
    }
  } catch (e) {
    return res.status(500).send(e);
  }
});
//メニューの作成
router.post("/", async (req, res) => {
  //データが仕様に合っているか確認する
  let { error } = menuValidation(req.body);
  if (error) {
    return res.status(400).send(error.details[0].message);
  }
  //identity認証
  if (req.user.isCustomer()) {
    return res
      .status(400)
      .send(
        "サプライヤーさんしかmenuを作れる、サプライヤーであれば、サプライヤーアカウント経由でログインお願いします"
      );
  }
  let { tittle, description, price } = req.body;
  try {
    let newMenu = new Menu({
      tittle,
      description,
      price,
      supplyer: req.user._id,
    });
    let savedMenu = await newMenu.save();
    return res.send({ message: "メニュー作成成功", savedMenu });
  } catch (e) {
    return res.status(500).send("メニュー作成できません");
  }
});

//idでメニーを注文する
router.post("/enroll/:_id", async (req, res) => {
  let { _id } = req.params;
  try {
    let menu = await Menu.findOne({ _id });
    menu.customer.push(req.user._id);
    await menu.save();
    res.send("注文完了");
  } catch {}
});

module.exports = router;
