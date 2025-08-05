import React from "react";
import * as Yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useDispatch } from "react-redux";
import { LoginUser } from "../../redux/slices/auth";
import FormProvider from "../../components/hookForm/FormProvider";
import RHFTextField from "../../components/hookForm/RHFTextField";
import classNames from "classnames/bind";
import Styles from "./Auth.module.scss";
import { Link } from "react-router-dom";
import { Alert } from "@mui/material";
import { MdLogin } from "react-icons/md";

const cx = classNames.bind(Styles);

const LoginForm = () => {
  const dispatch = useDispatch();

  const LoginSchema = Yup.object().shape({
    email: Yup.string()
      .required("Correo electrónico es obligatorio")
      .email("El correo electrónico debe ser una dirección válida"),
    password: Yup.string().required("Se requiere contraseña"),
  });

  const methods = useForm({
    resolver: yupResolver(LoginSchema),
  });

  const {
    reset,
    setError,
    handleSubmit,
    formState: { errors },
  } = methods;

  const onSubmit = async (data) => {
    try {
      dispatch(LoginUser(data));
    } catch (err) {
      console.log(err);
      reset();
      setError("afterSubmit", {
        ...err,
        message: err.message,
      });
    }
  };

  return (
    <FormProvider
      methods={methods}
      onSubmit={handleSubmit(onSubmit)}
      className={cx("wrapper")}
    >
      <span className={cx("title")}>Iniciar sesión</span>
      <div className={cx("wrapper-input")}>
        <div className={cx("wr-input")}>
          <div className={cx("title-input")}>
            Ingrese tu correo electrónico
          </div>
          <RHFTextField name="email" type="email" />
        </div>
        <div className={cx("wr-input")}>
          <div className={cx("title-input")}>Ingrese tu contraseña</div>

          <RHFTextField name="password" type="password" />
        </div>

        {!!errors.afterSubmit && (
          <Alert severity="error">{errors.afterSubmit.message}</Alert>
        )}
      </div>

      <div className={cx("desc")}>
        <label className={cx("remember-pw")}>
          <input type="checkbox" className={cx("remember-input")}></input>
          Recuérdame
        </label>
        <Link to="/reset-password" className={cx("link-item")}>
          Olvidaste tu contraseña
        </Link>
      </div>

      <button className={cx("submit-btn")}>
      Iniciar
      </button>
    </FormProvider>
  );
};

export default LoginForm;
