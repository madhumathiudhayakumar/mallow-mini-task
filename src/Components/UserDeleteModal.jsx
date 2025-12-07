import { Modal, Divider } from "antd";

const UserDeleteModal = ({ visible, onCancel, onConfirm, user, loading }) => {
  return (
    <Modal
      title="Confirm Delete"
      open={visible}
      onOk={onConfirm}
      onCancel={onCancel}
      okText="Yes"
      cancelText="No"
      okButtonProps={{ danger: true, loading }}
      centered
      maskClosable={!loading}
    >
      <Divider style={{ margin: "12px 0" }} />

      <p>
        Are you sure you want to delete{" "}
        <strong>
          {user?.first_name} {user?.last_name}
        </strong>{" "}
        user ?
      </p>
    </Modal>
  );
};

export default UserDeleteModal;
