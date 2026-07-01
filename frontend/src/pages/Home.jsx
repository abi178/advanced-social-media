import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import CreatePost from "../components/CreatePost";
import PostCard from "../components/PostCard";

import { getAllPosts } from "../services/postService";

function Home() {
  const [posts, setPosts] = useState([]);

  const loadPosts = async () => {
    try {
      const data = await getAllPosts();

      setPosts(data.posts);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  return (
    <>
      <Navbar />

      <div 
        className="home-container"
        style={{
          width: "700px",
          margin: "30px auto",
        }}
      >
        <div className="create-post">
          <CreatePost onPostCreated={loadPosts} />
        </div>

        {posts.length === 0 ? (
          <div className="empty-feed">
            <h3>No posts yet.</h3>
            <p>Be the first to share something!</p>
          </div>
        ) : (
          <div className="feed">
            {posts.map((post) => (
              <PostCard
               key={post._id}
               post={post}
               refreshPosts={loadPosts}
            />
          ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Home;