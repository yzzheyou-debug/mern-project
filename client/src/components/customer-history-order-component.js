import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import menuService from "../services/menu-service";

const CustomerHistoryOrderComponent = ({ currentUser, setCurrentUser }) => {
  const navigate = useNavigate();
  const handleTakeTologin = () => {
    navigate("/login");
  };
  let [menuData, setMenuData] = useState("");
  useEffect(() => {
    let _id;
    if (currentUser) {
      _id = currentUser.user._id;
      if (currentUser.user.role == "Supplyer") {
        menuService
          .get(_id)
          .then((data) => {
            setMenuData(data.data);
          })
          .catch((e) => {
            console.log(e);
          });
      }
      if (currentUser.user.role == "Customer") {
        menuService
          .getMarkedMenu(_id)
          .then((data) => {
            setMenuData(data.data);
          })
          .catch((e) => {
            console.log(e);
          });
      }
    }
  }, []);
  return (
    <div style={{ padding: "3rem" }}>
      {!currentUser && (
        <div>
          <p>メニューを見るには、ログインが必要されています</p>
          <button
            className="btn btn-primary btn-lg"
            onClick={handleTakeTologin}
          >
            ログイン画面へ戻る
          </button>
        </div>
      )}
      {currentUser && currentUser.user.role == "Supplyer" && (
        <h1>supply画面へようこそ</h1>
      )}
      {currentUser && currentUser.user.role == "Customer" && (
        <h1>Customer画面へようこそ</h1>
      )}
      {currentUser && menuData && menuData.length != 0 && (
        <div style={{ display: "flex", flexWrap: "wrap" }}>
          {menuData.map((menu) => {
            return (
              <div className="card" style={{ width: "18rem", margin: "1rem" }}>
                <div className="card-body">
                  <h5 className="card-tittle">メニュー:{menu.tittle}</h5>
                  <p style={{ margin: "0.5rem 0rem" }} className="card-text">
                    {menu.description}
                  </p>
                  <p style={{ margin: "0.5rem 0rem" }}>
                    歴史注文人数:{menu.customer.length}
                  </p>
                  <p style={{ margin: "0.5rem 0rem" }}>価額:{menu.price}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
export default CustomerHistoryOrderComponent;
