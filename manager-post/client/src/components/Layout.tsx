import React, { useState } from "react";
import { useEffect } from "react";
import Body from "./Body";
import Header from "./Header";
import axios from "axios";

export interface Post {
  id: string;
  title: string;
  image: string;
  date: string;
  status: boolean;
}

export default function Layout() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterPost, setFilterPost] = useState("");

  function getAllPost() {
    axios
      .get("http://localhost:3000/list-post")
      .then((res) => setPosts(res.data))
      .catch((error) => {
        console.log("lỗi không thể lấy dữ liệu ", error);
      });
  }

  useEffect(() => {
    getAllPost();
  }, []);
  async function toggleCompleted(id: string) {
    try {
      const current = posts.find((p) => p.id === id);

      if (!current) return;
      const res = await axios.patch(`http://localhost:3000/list-post/${id}`, {
        status: !current.status,
      });

      setPosts((prev) => prev.map((p) => (p.id === id ? res.data : p)));
    } catch (err) {
      console.error("Toggle thất bại:", err);
    }
  }

  const createPost = (title: string, image: string) => {
    const newId = Math.random().toString(36).substring(2, 9);
    const today = new Date();
    const formattedDate = today.toLocaleDateString("vi-VN");

    const newPost: Post = {
      id: newId,
      title: title,
      image: image,
      status: false,
      date: formattedDate,
    };

    axios
      .post(`http://localhost:3000/list-post`, newPost)
      .then(() => {
        console.log("Thêm dữ liệu thành công");
      })
      .catch((error) => {
        console.log("Lỗi không thể thêm dữ liệu", error);
      });
  };

  const updatePost = async (id: string, data: Partial<Post>) => {
    try {
      const res = await axios.patch<Post>(
        `http://localhost:3000/list-post/${id}`,
        data
      );

      setPosts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, ...res.data } : p))
      );
    } catch (error) {
      console.error("Lỗi khi cập nhật:", error);
    }
  };

const filteredPosts = posts.filter((p) => {
  const matchSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase());
  const matchFilter =
    filterPost === ""
      ? true
      : filterPost === "Đã xuất bản"
      ? p.status === true
      : p.status === false;

  return matchSearch && matchFilter;
});


  return (
    <div>
      <Header
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        posts={posts}
        createPost={createPost}
        filterPost={filterPost}
        setFilter={setFilterPost}
      ></Header>
      <Body
        posts={filteredPosts}
        updatePost={updatePost}
        toggleCompleted={toggleCompleted}
      ></Body>
    </div>
  );
}
