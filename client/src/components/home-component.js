import React from "react";

const HomeComponent = () => {
  return (
    <main>
      <div className="container py-4">
        <div className="p-5 mb-4 bg-light rounded-3">
          <div className="container-fluid py-5">
            <h1 className="display-5 fw-bold">注文システム</h1>
            <p className="col-md-8 fs-4">
              当システムは、フロントエンドにReact.js、バックエンドにNode.jsとMongoDBを採用しています。これはMERNスタックと呼ばれる構成で、現代的なウェブサイトを開発する上で非常に人気のある技術の一つです。
            </p>
            {/* <button className="btn btn-primary btn-lg" type="button">
              
            </button> */}
          </div>
        </div>

        <div className="row align-items-md-stretch">
          <div className="col-md-6">
            <div className="h-100 p-5 text-white bg-dark rounded-3">
              <h2>お客様として</h2>
              <p>
                好きの食べ物を注文できます。練習用のため、くれぐれも個人情報を漏れないようにお願いします
              </p>
              <button className="btn btn-outline-light" type="button">
                ログイン、または会員登録
              </button>
            </div>
          </div>
          <div className="col-md-6">
            <div className="h-100 p-5 bg-light border rounded-3">
              <h2>サプライヤーとして</h2>
              <p>
                メニューを提供できます。練習用のため、くれぐれも個人情報を漏れないようにお願いします
              </p>
              <button className="btn btn-outline-secondary" type="button">
                メニューをセット始め
              </button>
            </div>
          </div>
        </div>

        <footer className="pt-3 mt-4 text-muted border-top">
          &copy; 2025 You Zhe
        </footer>
      </div>
    </main>
  );
};

export default HomeComponent;
