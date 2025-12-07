import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { Button, Card, Checkbox, Flex, Input, message } from "antd";
import { Form, Formik } from "formik";
import * as Yup from "yup";

import { clearError, loginUser } from "../redux/slices/AuthSlice";

const initialValues = {
  email: "",
  password: "",
  remember: false,
};

const validationSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  password: Yup.string().required("Password is required"),
});

const LoginScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector(
    (state) => state.auth
  );

  const handleSubmit = async (values) => {
    console.log("Form data", values);
    const response = await dispatch(loginUser(values));

    if (response.meta.requestStatus === "fulfilled") {
      message.success("Login Successful 🎉");
      setTimeout(() => navigate("/users"), 800);
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        background: "#e5e5e5",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <Card
        style={{
          width: "400px",
          borderRadius: "10px",
          boxShadow: "0 4px 12px rgba(0,0,0,.1)",
        }}
      >
        <h2 style={{ textAlign: "center" }}>Login</h2>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ values, handleChange, handleBlur, errors, touched }) => (
            <Form>
              <Flex vertical gap="middle">
                <div>
                  <Input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    onChange={(e) => {
                      dispatch(clearError());
                      handleChange(e);
                    }}
                    onBlur={handleBlur}
                    value={values.email}
                    prefix={<UserOutlined />}
                    status={errors.email && touched.email ? "error" : ""}
                  />
                  {errors.email && touched.email && (
                    <p
                      style={{
                        color: "red",
                        fontSize: "12px",
                        textAlign: "left",
                      }}
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
                <div>
                  <Input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    onChange={(e) => {
                      dispatch(clearError());
                      handleChange(e);
                    }}
                    onBlur={handleBlur}
                    value={values.password}
                    prefix={<LockOutlined />}
                    status={errors.password && touched.password ? "error" : ""}
                  />
                  {errors.password && touched.password && (
                    <p
                      style={{
                        color: "red",
                        fontSize: "12px",
                        textAlign: "left",
                      }}
                    >
                      {errors.password}
                    </p>
                  )}
                  {error && (
                    <p
                      style={{
                        color: "red",
                        fontSize: "12px",
                        textAlign: "left",
                      }}
                    >
                      {error}
                    </p>
                  )}
                </div>
                <Checkbox
                  name="remember"
                  onChange={handleChange}
                  checked={values.remember}
                >
                  Remember Me{" "}
                </Checkbox>

                <Button
                  type="primary"
                  block
                  htmlType="submit"
                  loading={loading}
                >
                  Log in
                </Button>
              </Flex>
            </Form>
          )}
        </Formik>
      </Card>
    </div>
  );
};
export default LoginScreen;
