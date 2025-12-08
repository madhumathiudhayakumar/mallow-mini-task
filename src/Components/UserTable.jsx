import React, { useEffect } from "react";
import { Table, Button, Avatar, Pagination } from "antd";

import "../css/UserTable.css";

const UserTable = ({
  users,
  loading,
  page,
  setPage,
  isEditClick,
  isDeleteClick,
  isSearching,
}) => {
  useEffect(() => {
    setPage(1);
  }, []); // eslint-disable-next-line

  const columns = [
    {
      title: "",
      dataIndex: "avatar",
      render: (avatar) => <Avatar size={40} src={avatar} />,
    },
    {
      title: "Email",
      dataIndex: "email",
      render: (email) => <a href={`mailto:${email}`}>{email}</a>,
    },
    {
      title: "First Name",
      dataIndex: "first_name",
    },
    {
      title: "Last Name",
      dataIndex: "last_name",
    },
    {
      title: "Actions",
      dataIndex: "",
      render: (userData) => {
        return (
          <div className="action">
            <Button type="primary" onClick={() => isEditClick(userData)}>
              Edit
            </Button>
            <Button
              danger
              type="primary"
              onClick={() => isDeleteClick(userData)}
            >
              Delete
            </Button>
          </div>
        );
      },
    },
  ];

  return (
    <>
      <Table
        className="userTable"
        columns={columns}
        dataSource={users?.data}
        rowKey="id"
        loading={loading}
        pagination={false}
        style={{ overflowY: "hidden" }}
      />
      {users?.data?.length > 0 && (
        <div className="paginationWrapper">
          <Pagination
            current={page}
            total={isSearching ? users?.data?.length : users.total}
            pageSize={isSearching ? users?.data?.length : users.per_page}
            onChange={(page) => setPage(page)}
          />
        </div>
      )}
    </>
  );
};

export default UserTable;
