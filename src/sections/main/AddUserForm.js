import React, { useEffect, useState } from "react";
import * as Yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useDispatch } from "react-redux";
import FormProvider from "../../components/hookForm/FormProvider";
import RHFTextFieldAdd from "../../components/hookForm/RHFTextFieldAdd";
import classNames from "classnames/bind";
import Styles from "./AddUserForm.module.scss";
import { Alert, IconButton, InputAdornment } from "@mui/material";
import { RHFRadioGroup } from "../../components/hookForm";
import { FaPen } from "react-icons/fa";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { addUser } from "../../redux/slices/app";

const cx = classNames.bind(Styles);

const AddUserForm = ({ onHide }) => {
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const AddUserSchema = Yup.object().shape({
    fullName: Yup.string().required("Por favor, introduce tu nombre completo"),
    email: Yup.string()
      .required("Correo electrónico es obligatorio")
      .email("El correo electrónico debe ser una dirección válida"),
    phone: Yup.string()
      .matches(/^[0-9]+$/, "Por favor, introduce solo números")
      .required("Por favor, introduce tu número de teléfono"),
    password: Yup.string()
      .min(6, "La contraseña debe tener al menos 6 caracteres")
      .required("Por favor, introduce tu contraseña"),
    confirmPassword: Yup.string()
      .required("Por favor, introduce tu contraseña de confirmación")
      .oneOf([Yup.ref("password"), null], "Passwords must match"),
    role: Yup.string()
      .required("Por favor, selecciona una opción")
      .oneOf(["OPERATOR", "SUPERVISOR"], "Opción no válida"),
  });

  const methods = useForm({
    resolver: yupResolver(AddUserSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      role: "",
    },
  });

  const {
    reset,
    setError,
    handleSubmit,
    formState: { errors },
  } = methods;

  const onSubmit = async (data) => {
    try {
      dispatch(addUser(data));
      reset();
    } catch (err) {
      console.log(err);
      reset();
      setError("afterSubmit", {
        ...err,
        message: err.message,
      });
    }
  };

  const handleClose = (e) => {
    e.preventDefault();
    reset();
    onHide();
  };

  useEffect(() => {
    reset();
  }, [onHide]);

  return (
    <FormProvider
      methods={methods}
      onSubmit={handleSubmit(onSubmit)}
      className={cx("wrapper")}
    >
      <div className={cx("wrapper-input")}>
        <div className={cx("wr-input")}>
          <span className={cx("input-title")}>Nombre completo</span>
          <RHFTextFieldAdd
            name="fullName"
            placeholder="Introduce tu nombre"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton>
                    <FaPen />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </div>
        <div className={cx("wr-input")}>
          <span className={cx("input-title")}>Correo electrónico</span>
          <RHFTextFieldAdd
            name="email"
            type="email"
            placeholder="Introduce tu correo electrónico"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton>
                    <FaPen />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </div>
        <div className={cx("wr-input")}>
          <span className={cx("input-title")}>Número de teléfono</span>
          <RHFTextFieldAdd
            name="phone"
            placeholder="IIntroduce tu número de teléfono"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton>
                    <FaPen />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </div>
        <div className={cx("wr-input")}>
          <span className={cx("input-title")}>Contraseña</span>
          <RHFTextFieldAdd
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Introduce tu contraseña"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                  >
                    {showPassword ? (
                      <FaEye fontSize={20} />
                    ) : (
                      <FaEyeSlash fontSize={20} />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </div>
        <div className={cx("wr-input")}>
          <span className={cx("input-title")}>Confirmar contraseña</span>
          <RHFTextFieldAdd
            name="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Vuelve a introducir tu contraseña de confirmación"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    edge="end"
                  >
                    {showConfirmPassword ? (
                      <FaEye fontSize={20} />
                    ) : (
                      <FaEyeSlash fontSize={20} />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </div>
        <div className={cx("wr-input")}>
          <span className={cx("input-title")}>Autoridad</span>
          <RHFRadioGroup
            name="role"
            options={[
              { value: "SUPERVISOR", label: "Supervisor" },
              { value: "OPERATOR", label: "Operator" },
            ]}
          />
        </div>

        {!!errors.afterSubmit && (
          <Alert severity="error">{errors.afterSubmit.message}</Alert>
        )}
      </div>

      <div className={cx("footer-btn")}>
        <button className={cx("close-btn")} onClick={handleClose}>
          Cancelar
        </button>
        <button className={cx("submit-btn")}>Guardar cambios</button>
      </div>
    </FormProvider>
  );
};

export default AddUserForm;
