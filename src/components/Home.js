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

import React, { useEffect, useState } from "react";
import "./Home.css";
import { getDocs, collection, deleteDoc, doc } from "firebase/firestore";
import { db, auth } from "../firebase.js";
import { redirect } from "react-router-dom";

const Home = () => {
  // 投稿データを保存するstate
  const [postLists, setPostLists] = useState([]);
  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "posts", id));
    window.location.reload();
  };

  useEffect(() => {
    const getPosts = async () => {
      try {
        // Firestoreからpostsコレクションのデータを取得
        const data = await getDocs(collection(db, "posts"));

        console.log(data);

        // 取得したデータを配列に変換してstateに保存
        setPostLists(
          data.docs.map((doc) => ({
            ...doc.data(),
            id: doc.id,
          })),
        );
      } catch (error) {
        console.error("投稿の取得に失敗しました:", error);
      }
    };

    getPosts();
  }, []);

  return (
    <div className="homePage">
      {postLists.map((post) => {
        return (
          <div className="postContents" key={post.id}>
            <div className="postHeader">
              <h1>{post.title}</h1>
            </div>

            <div className="postTextContainer">{post.postText}</div>

            <div className="nameAndDeleteButton">
              <h3>@{post.author?.username}</h3>
              {post.author.id === auth.currentUser?.uid && (
                <button onClick={() => handleDelete(post.id)}>削除</button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Home;
