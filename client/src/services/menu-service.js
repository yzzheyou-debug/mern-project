import axios from "axios";
const API_URL = "http://localhost:8080/api/menu";

class MenuService {
  post(tittle, description, price) {
    let token;
    if (localStorage.getItem("user")) {
      token = JSON.parse(localStorage.getItem("user")).token;
    } else {
      token = "";
    }
    return axios.post(
      API_URL,
      { tittle, description, price },
      {
        headers: {
          Authorization: token,
        },
      }
    );
  }
  //customer IDで，マークメニューを探す
  getMarkedMenu(_id) {
    let token;
    if (localStorage.getItem("user")) {
      token = JSON.parse(localStorage.getItem("user")).token;
    } else {
      token = "";
    }
    return axios.get(API_URL + "/customer/" + _id, {
      headers: { Authorization: token },
    });
  }
  //supplyerのIDで、該当するメニューを探す
  get(_id) {
    let token;
    if (localStorage.getItem("user")) {
      token = JSON.parse(localStorage.getItem("user")).token;
    } else {
      token = "";
    }
    return axios.get(API_URL + "/supplyer/" + _id, {
      headers: {
        Authorization: token,
      },
    });
  }
  //全てのメニーをゲット
  getAllMenu(skip = 0) {
    let token;
    if (localStorage.getItem("user")) {
      token = JSON.parse(localStorage.getItem("user")).token;
    } else {
      token = "";
    }
    return axios.get(API_URL, {
      params: {
        skip: skip,
      },
      headers: {
        Authorization: token,
      },
    });
  }

  //Menuの名前でメニューを探す
  getMenuByName(name) {
    let token;
    if (localStorage.getItem("user")) {
      token = JSON.parse(localStorage.getItem("user")).token;
    } else {
      token = "";
    }
    return axios.get(API_URL + "/findByName/" + name, {
      headers: { Authorization: token },
    });
  }
  enroll(_id) {
    let token;
    if (localStorage.getItem("user")) {
      token = JSON.parse(localStorage.getItem("user")).token;
    } else {
      token = "";
    }
    return axios.post(
      API_URL + "/enroll/" + _id,
      {},
      {
        headers: {
          Authorization: token,
        },
      }
    );
  }
}

export default new MenuService();
