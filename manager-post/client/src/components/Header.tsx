import React, { useState, type ChangeEvent } from "react";
import MDEditor from "@uiw/react-md-editor";
import Swal from "sweetalert2";
import type { Post } from "./Layout";

interface HeaderProps {
  posts: Post[];
  createPost: (title: string, image: string) => void;
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
  filterPost: string;
  setFilter: React.Dispatch<React.SetStateAction<string>>;
}

interface InputState {
  title: string;
  image: string;
}

export default function Header({
  createPost,
  searchTerm,
  setSearchTerm,
  filterPost,
  setFilter,
}: HeaderProps) {
  const [value, setValue] = React.useState("**Hello world!!!**");
  const [input, setInput] = useState<InputState>({ title: "", image: "" });
  const [isAddPost, setIsAddPost] = useState(false);

  const handleAdd = () => setIsAddPost(true);

  const handleConfirm = () => {
    Swal.fire({
      title: "Bạn chắc chắn?",
      text: "Hành động này không thể hoàn tác!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Xác nhận reset form",
    }).then((result) => {
      if (result.isConfirmed) {
        setValue("");
        setInput({ title: "", image: "" });
        Swal.fire("Đã reset!", "Dữ liệu đã được reset.", "success");
      }
    });
  };

  const handleExport = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!input.title || !input.image) {
      Swal.fire(
        "Lỗi",
        "Tên bài viết và hình ảnh không được để trống!",
        "error"
      );
      return;
    }

    createPost(input.title, input.image);

    Swal.fire("Thành công!", "Bài viết đã được xuất bản.", "success");

    const modalEl = document.getElementById("exampleModal");
    if (modalEl) {
      const modal =
        window.bootstrap.Modal.getInstance(modalEl) ||
        new window.bootstrap.Modal(modalEl);
      modal.hide();
    }

    setInput({ title: "", image: "" });
    setValue("");
    setIsAddPost(false);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInput((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelect =(e : ChangeEvent<HTMLSelectElement>) => {
      setFilter(e.target.value);
  }

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "24px",
        }}
      >
        <div style={{ display: "flex", gap: "12px" }}>
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ borderRadius: "7px", padding: "7px" }}
            type="text"
            placeholder="Nhập từ khoá tìm kiếm"
          />
          <select   value={filterPost} onChange={handleSelect} style={{ borderRadius: "7px", padding: "7px" }}>
            <option value="">Lọc bài viết</option>
            <option value="Đã xuất bản">Đã xuất bản</option>
            <option value="Ngừng xuất bản">Ngừng xuất bản</option>
          </select>
        </div>
        <button
          onClick={handleAdd}
          data-bs-toggle="modal"
          data-bs-target="#exampleModal"
          style={{
            backgroundColor: "#2563EB",
            padding: "10px",
            border: "none",
            color: "#fff",
            borderRadius: "8px",
          }}
        >
          Thêm mới bài viết
        </button>
      </div>

      <div
        className="modal fade"
        id="exampleModal"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="exampleModalLabel">
                Thêm mới bài viết
              </h1>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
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

                <h5 style={{ padding: "12px" }}>Nội dung</h5>
                <div className="container">
                  <MDEditor
                    value={value}
                    onChange={(val) => setValue(val || "")}
                  />
                  <MDEditor.Markdown
                    source={value}
                    style={{ whiteSpace: "pre-wrap" }}
                  />
                </div>

                <div className="modal-footer">
                  <button
                    onClick={handleConfirm}
                    type="button"
                    className="btn btn-secondary"
                  >
                    Huỷ
                  </button>
                  <button type="submit" className="btn btn-primary">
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
