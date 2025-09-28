import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MenuService from "../services/menu-service";

const EnrollComponent = (props) => {
  let { currentUser, setCurrentUser } = props;
  const navigate = useNavigate();
  let [searchInput, setSearchInput] = useState("");
  let [searchResult, setSearchResult] = useState(null);
  let [menuData, setMenuData] = useState("");
  let [isSorted, setIsSorted] = useState(false);
  let [originalMenuData, setOriginalMenuData] = useState([]);
  let [originalSearchResult, setOriginalSearchResult] = useState([]);
  let [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    MenuService.getAllMenu()
      .then((data) => {
        if (currentUser.user.role == "Customer") {
          setMenuData(data.data);
          setOriginalMenuData(data.data);
        }
      })
      .catch((e) => {
        console.log(e);
      });
  }, []);

  //dataを序列する（注文人数で）
  const menuSortByOrder = () => {
    if (!isSorted && searchResult && searchResult.length > 0) {
      const sortedResult = [...searchResult];
      sortedResult.sort((a, b) => b.customer.length - a.customer.length);
      setSearchResult(sortedResult);
      setIsSorted(true);
    } else if (!isSorted && menuData && menuData.length > 0) {
      const sortedResult = [...menuData];
      sortedResult.sort((a, b) => b.customer.length - a.customer.length);
      setMenuData(sortedResult);
      setIsSorted(true);
    } else if (isSorted && searchResult && searchResult.length > 0) {
      setSearchResult(originalSearchResult);
      setIsSorted(false);
    } else if (isSorted && menuData && menuData.length > 0) {
      setMenuData(originalMenuData);
      setIsSorted(false);
    }
  };

  const handleTakeToLogin = () => {
    navigate("/login");
  };
  const handleChangeInput = (e) => {
    if (!e.target.value) {
      setSearchResult(null);
      setIsSorted(false);
    }
    setSearchInput(e.target.value);
  };
  const handleSearch = () => {
    MenuService.getMenuByName(searchInput)
      .then((data) => {
        setSearchResult(data.data);
        setOriginalSearchResult(data.data);
        setIsSorted(false);
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const handleEnroll = (e) => {
    MenuService.enroll(e.target.id)
      .then(() => {
        window.alert("注文成功しました");
        navigate("/menu");
      })
      .catch((err) => {
        console.log(err);
      });
  };
  //search結果によって、more buttonの形が変わる
  const getMoreMenuData = () => {
    let skip = menuData.length;
    MenuService.getAllMenu(skip)
      .then((data) => {
        const newData = data.data;
        if (newData.length === 0) {
          setHasMore(false);
          return;
        }

        setMenuData((prevData) => {
          const combinedData = [...prevData, ...newData];
          setOriginalMenuData(combinedData);

          return combinedData;
        });

        if (newData.length < 5) {
          setHasMore(false);
          return;
        }
      })

      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div style={{ padding: "3rem" }}>
      {!currentUser && (
        <div>
          <p>ログインしてください。</p>
          <button
            className="btn btn-primary btn-lg"
            onClick={handleTakeToLogin}
          >
            ログイン画面へ戻る
          </button>
        </div>
      )}
      {currentUser && currentUser.user.role == "Supplyer" && (
        <div>
          <h1>customerしか注文できます</h1>
        </div>
      )}
      {currentUser && currentUser.user.role == "Customer" && (
        <div className="search input-group mb-3">
          <input
            onChange={handleChangeInput}
            type="text"
            className="form-control"
          />
          <button onClick={handleSearch} className="btn btn-primary">
            Search
          </button>
        </div>
      )}
      {currentUser && currentUser.user.role == "Customer" && (
        <button onClick={menuSortByOrder} className="btn btn-secondary ms-2">
          {isSorted ? "もとどりにする" : "歴史注文人数で並ぶ"}
        </button>
      )}
      {currentUser && searchResult && searchResult.length != 0 && (
        <div>
          {searchResult.map((menu) => (
            <div key={menu._id} className="card" style={{ width: "18rem" }}>
              <div className="card-body">
                <h5 className="card-title">課程名稱：{menu.tittle}</h5>
                <p className="card-text">{menu.description}</p>
                <p>價格: {menu.price}</p>
                <p>歴史注文人數: {menu.customer.length}</p>
                <p>supplyer:{menu.supplyer.username}</p>
                <a
                  href="#"
                  onClick={handleEnroll}
                  className="card-text btn btn-primary"
                  id={menu._id}
                >
                  註冊課程
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {currentUser &&
        menuData &&
        menuData.length != 0 &&
        searchResult === null && (
          <div style={{ display: "flex", flexWrap: "wrap" }}>
            {menuData.map((menu) => {
              return (
                <div
                  className="card"
                  style={{ width: "18rem", margin: "1rem" }}
                >
                  <div className="card-body">
                    <h5 className="card-tittle">メニュー:{menu.tittle}</h5>
                    <p style={{ margin: "0.5rem 0rem" }} className="card-text">
                      {menu.description}
                    </p>
                    <p style={{ margin: "0.5rem 0rem" }}>
                      歴史注文人数:{menu.customer.length}
                    </p>
                    <p style={{ margin: "0.5rem 0rem" }}>価額:{menu.price}</p>
                    <p style={{ margin: "0.5rem 0rem" }}>
                      創建時間:{menu.date.slice(0, 10)}
                    </p>
                    <a
                      href="#"
                      onClick={handleEnroll}
                      className="card-text btn btn-primary"
                      id={menu._id}
                    >
                      注文
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      {currentUser && searchResult && searchResult.length === 0 && (
        <div>
          <h4>検査結果:</h4>
          <p>すみません、対応のメニーを見つかりません</p>
        </div>
      )}
      <div className="d-flex justify-content-center mt-3">
        {hasMore
          ? currentUser &&
            currentUser.user.role == "Customer" && (
              <button
                onClick={getMoreMenuData}
                className="btn btn-secondary ms-2"
              >
                more
              </button>
            )
          : currentUser &&
            currentUser.user.role == "Customer" && (
              <button className="btn btn-secondary" disabled>
                nomore
              </button>
            )}
        {/* {currentUser && currentUser.user.role == "Customer" && (
          <button onClick={getMoreMenuData} className="btn btn-secondary ms-2">
            more
          </button>
        )} */}
      </div>
    </div>
  );
};

export default EnrollComponent;
