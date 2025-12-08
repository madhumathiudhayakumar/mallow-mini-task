import React, { useEffect } from "react";

import { Card, Avatar, Button, Pagination, Spin, Empty } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";

import "../css/UserCardView.css";

const UserCardView = ({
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

  return (
    <div>
      {loading ? (
        <div className="loaderWrapper">
          <Spin size="large" />
        </div>
      ) : (
        <>
          {users?.data?.length === 0 ? (
            <div
              style={{
                justifyContent: "center",
                alignItems: "center",
                display: "flex",
              }}
            >
              <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
            </div>
          ) : (
            <div className="gridContainer">
              {users?.data.map((user) => (
                <Card key={user.id} className="userCard">
                  <div className="cardContent">
                    <Avatar size={80} src={user.avatar} />
                    <h3 className="userName">
                      {user.first_name} {user.last_name}
                    </h3>
                    <p className="email">{user.email}</p>
                  </div>
                  <div className="actionButtons">
                    <Button
                      onClick={() => isEditClick(user)}
                      type="primary"
                      shape="circle"
                      icon={
                        <EditOutlined
                          style={{ fontSize: "20px", color: "#fff" }}
                        />
                      }
                      style={{
                        width: "40px",
                        height: "40px",
                        backgroundColor: "#1890ff",
                        borderColor: "#1890ff",
                      }}
                    />

                    <Button
                      onClick={() => isDeleteClick(user)}
                      type="primary"
                      danger
                      shape="circle"
                      icon={
                        <DeleteOutlined
                          style={{ fontSize: "20px", color: "#fff" }}
                        />
                      }
                      style={{
                        width: "40px",
                        height: "40px",
                        backgroundColor: "#ff4d4f",
                        borderColor: "#ff4d4f",
                      }}
                    />
                  </div>
                </Card>
              ))}
            </div>
          )}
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
      )}
    </div>
  );
};

export default UserCardView;
