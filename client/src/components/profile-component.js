import { useState } from "react";
import authService from "../services/auth-service";

const ProfileComponent = ({ currentUser, setCurrentUser }) => {
  return (
    <div style={{ padding: "3rem" }}>
      {!currentUser && (
        <div>個人プロファイルを取得しるには、まずログインお願いします</div>
      )}
      {currentUser && (
        <div>
          <h2>以下はお客様のプロファイル：</h2>

          <table className="table">
            <tbody>
              <tr>
                <td>
                  <strong>名前：{currentUser.user.username}</strong>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>ユーザID: {currentUser.user._id}</strong>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>電子メール: {currentUser.user.email}</strong>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>ロール: {currentUser.user.role}</strong>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ProfileComponent;
