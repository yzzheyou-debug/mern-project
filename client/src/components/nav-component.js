import React from "react";
import { Link } from "react-router-dom";
import authService from "../services/auth-service";

const NavComponent = ({ currentUser, setCurrentUser }) => {
  const handleLogout = async () => {
    let response = await authService.logout();
    window.alert("ログアウト成功");
    setCurrentUser(null);
  };

  return (
    <div>
      <nav>
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
          <div className="container-fluid">
            <button
              class="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span class="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav">
                <li className="nav-item">
                  <Link className="nav-link active" to="/">
                    ホームページ
                  </Link>
                </li>
                {!currentUser && (
                  <li className="nav-item">
                    <Link className="nav-link" to="/register">
                      会員登録
                    </Link>
                  </li>
                )}
                {!currentUser && (
                  <li className="nav-item">
                    <Link className="nav-link" to="/login">
                      ログイン
                    </Link>
                  </li>
                )}

                {currentUser && (
                  <li className="nav-item">
                    <Link onClick={handleLogout} className="nav-link" to="/">
                      ログアウト
                    </Link>
                  </li>
                )}

                <li className="nav-item">
                  <Link className="nav-link" to="/profile">
                    個人プロファイル
                  </Link>
                </li>

                {currentUser && (
                  <li className="nav-item">
                    <Link className="nav-link" to="/menu">
                      {currentUser && currentUser.user.role == "Supplyer"
                        ? "登録されたメニー"
                        : "歴史注文"}
                    </Link>
                  </li>
                )}

                {currentUser && currentUser.user.role == "Supplyer" && (
                  <li className="nav-item">
                    <Link className="nav-link" to="/postMenu">
                      メニューを作る
                    </Link>
                  </li>
                )}

                <li className="nav-item">
                  <Link className="nav-link" to="/enroll">
                    注文
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </nav>
    </div>
  );
};

export default NavComponent;
