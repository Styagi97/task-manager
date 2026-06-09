import { Link, useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";

import api from "../api/axiosConfig";

const Register = () => {
  const navigate = useNavigate();

  // Form Initial Values
  const initialValues = {
    name: "",
    email: "",
    password: "",
  };

  // Validation Schema
  const validationSchema = Yup.object({
    name: Yup.string()
      .min(3, "Name must be at least 3 characters")
      .required("Name is required"),

    email: Yup.string()
      .email("Invalid email")
      .required("Email is required"),

    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  // Register User
  const registerUser = async (
    values,
    { setSubmitting, resetForm }
  ) => {
    try {
      const response = await api.post(
        "/auth/register",
        values
      );

      toast.success(
        response.data.message ||
        "Registration successful!"
      );

      resetForm();

      setTimeout(() => {
        navigate("/");
      }, 1500);

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Registration failed"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-green-500 to-blue-600 flex items-center justify-center px-4">

      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-8">

        <h1 className="text-3xl font-bold text-center mb-2">
          Create Account
        </h1>

        <p className="text-center text-gray-500 mb-6">
          Register to continue
        </p>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={registerUser}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-4">

              <div>
                <Field
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  className="w-full border rounded-lg p-3"
                />

                <ErrorMessage
                  name="name"
                  component="p"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              <div>
                <Field
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  className="w-full border rounded-lg p-3"
                />

                <ErrorMessage
                  name="email"
                  component="p"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              <div>
                <Field
                  type="password"
                  name="password"
                  placeholder="Enter password"
                  className="w-full border rounded-lg p-3"
                />

                <ErrorMessage
                  name="password"
                  component="p"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg"
              >
                {isSubmitting
                  ? "Registering..."
                  : "Register"}
              </button>

            </Form>
          )}
        </Formik>

        <p className="text-center mt-5">
          Already have an account?

          <Link
            to="/"
            className="text-blue-600 font-semibold ml-2"
          >
            Login
          </Link>
        </p>

      </div>

    </div>
  );
};

export default Register;