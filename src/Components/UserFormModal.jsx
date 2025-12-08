import React from "react";
import { Modal, Input, Button, Divider } from "antd";
import { Form, Formik } from "formik";
import * as Yup from "yup";

import { CloseOutlined } from "@ant-design/icons";

import "../css/UserFormModal.css";

const UserFormModal = ({
  visible,
  onCancel,
  onModalSubmit,
  mode,
  initialValues,
  loading,
}) => {
  const defaultValues = {
    first_name: "",
    last_name: "",
    email: "",
    avatar: "",
  };

  const formInitialValues = initialValues
    ? { ...defaultValues, ...initialValues }
    : defaultValues;

  const validationSchema = Yup.object().shape({
    first_name: Yup.string().required("Please enter first name"),
    last_name: Yup.string().required("Please enter last name"),
    email: Yup.string()
      .email("Invalid email format")
      .required("Please enter email"),
    avatar: Yup.string()
      .url("Invalid URL")
      .required("Please enter profile image link"),
  });

  return (
    <Modal
      open={visible}
      footer={null}
      centered
      closable={false}
      className="userModal"
      destroyOnClose
    >
      <div className="modalHeader">
        <h2>{mode === "edit" ? "Edit User" : "Create New User"}</h2>
        <Button
          type="text"
          icon={<CloseOutlined />}
          onClick={onCancel}
          className="closeButton"
        />
      </div>

      <Divider />

      <Formik
        initialValues={formInitialValues}
        validationSchema={validationSchema}
        enableReinitialize
        onSubmit={(values, { resetForm }) => {
          onModalSubmit(values, resetForm);
        }}
        // onSubmit={(values, { resetForm }) => {
        //   onModalSubmit(values);
        //   resetForm();
        // //   onCancel();
        // }}
      >
        {({ values, errors, touched, handleChange, handleBlur, resetForm }) => (
          <Form className="userForm">
            <div className="formGroup">
              <label>
                <span className="required">*</span> First Name
              </label>
              <Input
                type="text"
                name="first_name"
                placeholder="Please Enter First Name"
                value={values.first_name}
                onChange={handleChange}
                onBlur={handleBlur}
                status={errors.first_name && touched.first_name ? "error" : ""}
              />
              {touched.first_name && errors.first_name && (
                <div className="error">{errors.first_name}</div>
              )}
            </div>

            <div className="formGroup">
              <label>
                <span className="required">*</span> Last Name
              </label>
              <Input
                type="text"
                name="last_name"
                value={values.last_name}
                placeholder="Please Enter Last Name"
                onChange={handleChange}
                onBlur={handleBlur}
                status={errors.last_name && touched.last_name ? "error" : ""}
              />
              {touched.last_name && errors.last_name && (
                <div className="error">{errors.last_name}</div>
              )}
            </div>

            <div className="formGroup">
              <label>
                <span className="required">*</span> Email
              </label>
              <Input
                type="email"
                name="email"
                value={values.email}
                placeholder="Please Enter Email"
                onChange={handleChange}
                onBlur={handleBlur}
                status={errors.email && touched.email ? "error" : ""}
              />
              {touched.email && errors.email && (
                <div className="error">{errors.email}</div>
              )}
            </div>

            <div className="formGroup">
              <label>
                <span className="required">*</span> Profile Image Link
              </label>
              <Input
                type="url"
                name="avatar"
                value={values.avatar}
                placeholder="Please Enter Profile Image Link"
                onChange={handleChange}
                onBlur={handleBlur}
                status={errors.avatar && touched.avatar ? "error" : ""}
              />
              {touched.avatar && errors.avatar && (
                <div className="error">{errors.avatar}</div>
              )}
            </div>

            <div className="formFooter">
              <Button
                onClick={() => {
                  resetForm();
                  onCancel();
                }}
              >
                Cancel
              </Button>
              <Button type="primary" htmlType="submit" loading={loading}>
                {mode === "edit" ? "Update" : "Save"}
              </Button>
            </div>
          </Form>
        )}
      </Formik>
    </Modal>
  );
};

export default UserFormModal;
