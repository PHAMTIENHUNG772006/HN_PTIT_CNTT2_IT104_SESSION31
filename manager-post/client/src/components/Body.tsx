import React, { useState, type ChangeEvent } from "react";
import type { Post } from "./Layout";

interface BodyProps {
  posts: Post[];
  toggleCompleted: (id: string) => Promise<void>;
  updatePost: (id: string, data: Partial<Post>) => Promise<void>;
}

interface InputState {
  title: string;
  image: string;
}

export default function Body({
  posts,
  toggleCompleted,
  updatePost,
}: BodyProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null); // toggle
  const [editId, setEditId] = useState<string | null>(null); // update
  const [input, setInput] = useState<InputState>({ title: "", image: "" });

  async function handleOk() {
    if (selectedId) {
      await toggleCompleted(selectedId);
      setSelectedId(null);
    }
  }

  function handleComplate(id: string) {
    setSelectedId(id);
  }

  function handleEdit(id: string) {
    const post = posts.find((p) => p.id === id);
    if (!post) return;
    setEditId(id);
    setInput({ title: post.title, image: post.image });
  }

  function handleExport(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!editId) return;
    updatePost(editId, {
      title: input.title,
      image: input.image,
    });
    setEditId(null);
    setInput({ title: "", image: "" });
  }

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setInput((prev) => ({ ...prev, [name]: value }));
  }

  return (
    <div style={{ padding: "24px", textAlign: "center" }}>
      <table className="table">
        <thead>
          <tr>
            <th>STT</th>
            <th>Tiêu đề</th>
            <th>Ảnh</th>
            <th>Ngày viết</th>
            <th>Trạng thái</th>
            <th>Chức năng</th>
          </tr>
        </thead>
        <tbody>
          {posts.length === 0 ? (
            <p>Không tìm thấy bài viết nào</p>
          ) : (
            posts.map((element, index) => (
              <tr key={element.id}>
                <td>{index + 1}</td>
                <td>{element.title}</td>
                <td>
                  <img style={{ width: "80px" }} src={element.image} alt="" />
                </td>
                <td>{element.date}</td>
                <td>{element.status ? "Đã xuất bản" : "Ngừng xuất bản"}</td>
                <td
                  style={{
                    display: "flex",
                    gap: "7px",
                    justifyContent: "space-around",
                    height: "75px",
                  }}
                >
                  <button
                    onClick={() => handleComplate(element.id)}
                    data-bs-toggle="modal"
                    data-bs-target="#toggle"
                    style={{
                      borderRadius: "8px",
                      border: "none",
                      backgroundColor: "#FAAD14",
                      color: "#fff",
                      width: "80px",
                    }}
                  >
                    Chặn
                  </button>
                  <button
                    onClick={() => handleEdit(element.id)}
                    data-bs-toggle="modal"
                    data-bs-target="#updateModal"
                    style={{
                      borderRadius: "8px",
                      border: "none",
                      backgroundColor: "#FFF7E6",
                      color: "#DB7B11",
                      width: "100px",
                    }}
                  >
                    Sửa
                  </button>
                  <button
                    style={{
                      borderRadius: "8px",
                      border: "none",
                      backgroundColor: "#FFF1F0",
                      color: "#D2596F",
                      width: "100px",
                    }}
                  >
                    Xoá
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <div className="modal fade" id="toggle" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5">Xác nhận</h1>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>
            <div className="modal-body">
              Bạn có chắc chắn muốn{" "}
              {posts.find((p) => p.id === selectedId)?.status
                ? "ngừng xuất bản"
                : "xuất bản lại"}{" "}
              bài viết này không?
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={handleOk}
                data-bs-dismiss="modal"
                className="btn btn-primary"
              >
                Xác nhận
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="modal fade" id="updateModal" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5">Cập nhật bài viết</h1>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleExport}>
                <div style={{ padding: "12px" }}>
                  <h5>Tên bài viết</h5>
                  <input
                    value={input.title}
                    onChange={handleChange}
                    name="title"
                    style={{
                      width: "100%",
                      borderRadius: "7px",
                      border: "2px solid #DCDCDC",
                    }}
                    type="text"
                  />
                </div>
                <div style={{ padding: "12px" }}>
                  <h5>Hình ảnh</h5>
                  <input
                    value={input.image}
                    onChange={handleChange}
                    name="image"
                    style={{
                      width: "100%",
                      borderRadius: "7px",
                      border: "2px solid #DCDCDC",
                    }}
                    type="text"
                  />
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    data-bs-dismiss="modal"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    data-bs-dismiss="modal"
                    className="btn btn-primary"
                  >
                    Cập nhật
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
