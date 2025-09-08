import React, { useState, useEffect } from "react";
import { Input, Button, Modal, message, Typography } from "antd";
import { EditOutlined, DeleteOutlined, SaveOutlined } from "@ant-design/icons";

const { Title } = Typography;

interface Note {
  id: number;
  text: string;
}

export default function MainNote() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isVisible, setIsModalVisible] = useState(false);
  const [toDelete, setToDelete] = useState<number | null>(null);

  useEffect(() => {
    const storedNotes = localStorage.getItem("notes");
    if (storedNotes) {
      setNotes(JSON.parse(storedNotes));
    }
  }, []);
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const handleAddOrUpdate = () => {
    if (!input.trim()) {
      message.warning("Vui lòng nhập nội dung ghi chú!");
      return;
    } else if (input.length > 500) {
      message.warning("Nội dung ghi chú không được vượt quá 500 ký tự!");
      return;
    }

    if (editingId !== null) {
      setNotes(
        notes.map((note) =>
          note.id === editingId ? { ...note, text: input } : note
        )
      );
      message.success("Đã cập nhật ghi chú!");
      setEditingId(null);
    } else {
      setNotes([...notes, { id: Date.now(), text: input }]);
      message.success("Đã thêm ghi chú mới!");
    }

    setInput("");
  };

  const handleEdit = (id: number) => {
    const note = notes.find((n) => n.id === id);
    if (note) {
      setInput(note.text);
      setEditingId(id);
    } else {
      message.error("Ghi chú không tồn tại!");
    }
  };

  const showDeleteConfirm = (id: number) => {
    setToDelete(id);
    setIsModalVisible(true);
  };

  const handleConfirmDelete = () => {
    if (toDelete !== null) {
      setNotes(notes.filter((note) => note.id !== toDelete));
      message.success("Đã xoá ghi chú!");
    } else {
      message.error("Ghi chú không tồn tại!");
    }
    setIsModalVisible(false);
    setToDelete(null);
  };

  return (
    <div
      style={{
        maxWidth: 500,
        margin: "30px auto",
        textAlign: "center",
        background: "#febf10",
        padding: 20,
        borderRadius: 12,
      }}
    >
      <Title level={2} style={{ color: "#000" }}>
        STICKY NOTE
      </Title>

      <Input.TextArea
        rows={4}
        value={input}
        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
          setInput(e.target.value)
        }
        placeholder="Nhập nội dung ghi chú: "
        maxLength={500}
        style={{ resize: "none" }}
      />

      <div>
        <Button
          type="primary"
          icon={<SaveOutlined />}
          onClick={handleAddOrUpdate}
          style={{ marginTop: 10 }}
        >
          {editingId !== null ? "Cập nhật" : "Thêm"}
        </Button>
      </div>

      <div style={{ marginTop: 20 }}>
        {notes.map((note) => (
          <div
            key={note.id}
            style={{
              background: "#e7e329",
              padding: "12px 16px",
              marginBottom: 10,
              borderRadius: 8,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
            }}
          >
            <span>{note.text}</span>
            <div>
              <Button
                type="text"
                icon={<EditOutlined />}
                onClick={() => handleEdit(note.id)}
              />
              <Button
                type="text"
                danger
                icon={<DeleteOutlined />}
                onClick={() => showDeleteConfirm(note.id)}
              />
            </div>
          </div>
        ))}
      </div>

      <Modal
        title="Xác nhận xoá note"
        open={isVisible}
        onOk={handleConfirmDelete}
        onCancel={() => setIsModalVisible(false)}
        okText="Xoá"
        cancelText="Huỷ"
        okButtonProps={{ danger: true }}
      >
        <p>Bạn có muốn xóa ghi chú này không?</p>
      </Modal>
    </div>
  );
}
