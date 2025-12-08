import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Alert, Button, Input, Layout, message, Segmented } from "antd";
import { BarsOutlined, TableOutlined } from "@ant-design/icons";

import {
  createUser,
  deleteUser,
  fetchUser,
  updateUser,
} from "../redux/slices/UserSlice";
import Navbar from "../Components/Navbar";
import UserTable from "../Components/UserTable";
import UserCardView from "../Components/UserCard";
import UserFormModal from "../Components/UserFormModal";
import UserDeleteModal from "../Components/UserDeleteModal";

import "../css/UserScreen.css";

const { Content } = Layout;
const { Search } = Input;

const UsersScreen = () => {
  const dispatch = useDispatch();
  const { users, loading, error } = useSelector((state) => state.user);

  const [page, setPage] = useState(1);
  const [selectedSegment, setSelectedSegment] = useState("Table");
  const [searchText, setSearchText] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMode, setModalMode] = useState("create");
  const [selectedUser, setSelectedUser] = useState(null);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);

  const handleCreateClick = () => {
    setModalMode("create");
    setSelectedUser(null);
    setModalVisible(true);
  };
  const handleEditClick = (user) => {
    setModalMode("edit");
    setSelectedUser(user);
    setModalVisible(true);
  };
  const handleDeleteClick = (user) => {
    setSelectedUser(user);
    setDeleteModalVisible(true);
  };

  const handleDeleteConfirm = async () => {
    const response = await dispatch(deleteUser(selectedUser.id));
    if (response.meta.requestStatus === "fulfilled") {
      message.success("User deleted successfully");
    }
    setDeleteModalVisible(false);
  };

  const handleSubmit = async (formData, resetForm) => {

    if (modalMode === "create") {
      const response = await dispatch(createUser(formData));
      if (response.meta.requestStatus === "fulfilled") {
        resetForm();
        message.success("New User Created Successfully");
      }
    } else {
      const response = await dispatch(
        updateUser({ id: selectedUser.id, data: formData })
      );
      if (response.meta.requestStatus === "fulfilled") {
        resetForm();
        message.success("User Updated Successfully");
      }
    }
    setModalVisible(false);
  };

  const filteredUsers = users?.data?.filter((user) =>
    `${user.first_name} ${user.last_name} `
      .toLowerCase()
      .includes(searchText.toLowerCase())
  );
  const isSearching = searchText.trim().length > 0;

  useEffect(() => {
    dispatch(fetchUser(page));
  }, [page]);

  useEffect(() => {
    if (isSearching) {
      setPage(1);
    }
  }, [searchText]);

  return (
    <Layout className="usersLayout">
      <Navbar />
      {error && <Alert type="error" title={error} banner />}
      <Content className="usersContent">
        <div className="usersContainer">
          <div className="usersHeader">
            <h3 className="usersTitle">Users</h3>
            <div className="usersActions">
              <Search
                placeholder="Search users..."
                onChange={(e) => setSearchText(e.target.value)}
                style={{ width: 200 }}
                allowClear
              />
              <Button type="primary" onClick={handleCreateClick}>
                Create User
              </Button>
            </div>
          </div>

          <div className="segmentWrapper">
            <Segmented
              value={selectedSegment}
              onChange={(value) => setSelectedSegment(value)}
              options={[
                { label: "Table", value: "Table", icon: <TableOutlined /> },
                { label: "Card", value: "Card", icon: <BarsOutlined /> },
              ]}
              className="customSegmented"
            />
          </div>

          {selectedSegment === "Table" ? (
            <UserTable
              users={{ ...users, data: filteredUsers }}
              loading={loading}
              page={page}
              setPage={setPage}
              isEditClick={handleEditClick}
              isDeleteClick={handleDeleteClick}
              isSearching={isSearching}
            />
          ) : (
            <UserCardView
              users={{ ...users, data: filteredUsers }}
              loading={loading}
              page={page}
              setPage={setPage}
              isEditClick={handleEditClick}
              isDeleteClick={handleDeleteClick}
              isSearching={isSearching}
            />
          )}
        </div>
        <UserFormModal
          visible={modalVisible}
          onCancel={() => setModalVisible(false)}
          onModalSubmit={handleSubmit}
          mode={modalMode}
          initialValues={selectedUser}
          loading={loading}
        />
        <UserDeleteModal
          visible={deleteModalVisible}
          onCancel={() => setDeleteModalVisible(false)}
          onConfirm={handleDeleteConfirm}
          user={selectedUser}
          loading={loading}
        />
      </Content>
    </Layout>
  );
};

export default UsersScreen;
