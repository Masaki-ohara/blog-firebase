// import React from "react";
// import "./Home.css";

// const Home = () => {
//   return (
//     <div className="homePage">
//       <div className="postContents">
//         <div className="postHeader">
//           <h1>タイトル</h1>
//         </div>
//         <div className="postContainer">Reactの勉強を始めました</div>
//         <div className="nameAndDeleteButton">
//           <h3>@</h3>
//           <button>削除</button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Home;
import React from "react";
import "./Home.css";

const Home = () => {
  return (
    <div className="homePage">
      <div className="postContents">
        <div className="postHeader">
          <h1>タイトル</h1>
        </div>
        <div className="postTextContainer">Reactの勉強を始めました</div>
        <div className="nameAndDeleteButton">
          <h3>@</h3>
          <button>削除</button>
        </div>
      </div>
    </div>
  );
};

export default Home;
