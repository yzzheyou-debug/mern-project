const express = require("express");
const app = express();
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();
const authRoute = require("./routes").auth;
const menuRoute = require("./routes").menu;
const passport = require("passport");
require("./config/passport")(passport);
const cors = require("cors");

mongoose
  .connect("mongodb://localhost:27017/mernDB")
  .then(() => {
    console.log("connecting to mongodb");
  })
  .catch((e) => {
    console.log(e);
  });

app.use(express.json());
app.use(express.urlencoded({ extends: true }));
app.use(cors());
app.use("/api/user", authRoute);

//このmenuRouteはjwtに保護されすべき
//if requestHeaderの中にjwtがないとしたら、requsetはunauthorizedとする
app.use(
  "/api/menu",
  //このpassport.authenticateはpassport.jsなかのJwtStrategyを使う
  passport.authenticate("jwt", { session: false }),
  menuRoute
);

//システムをログインするユーザがメニューを作るや注文できる
//jwt

app.listen(8080, () => {
  console.log("ポート8080でリッスン中。");
});
