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
import { updateUser } from "../../redux/slices/app";

const cx = classNames.bind(Styles);

const EditUserForm = ({ onHide, data }) => {
  const dispatch = useDispatch();

  const AddUserSchema = Yup.object().shape({
    fullName: Yup.string().required("Por favor, introduce tu nombre completo"),
    email: Yup.string()
      .required("Correo electrónico es obligatorio")
      .email("El correo electrónico debe ser una dirección válida"),
    phone: Yup.string()
      .matches(/^[0-9]+$/, "Por favor, introduce solo números")
      .required("Por favor, introduce tu número de teléfono"),
    role: Yup.string()
      .required("Por favor, selecciona una opción")
      .oneOf(["OPERATOR", "SUPERVISOR"], "Opción no válida"),
  });

  const methods = useForm({
    resolver: yupResolver(AddUserSchema),
    defaultValues: {
      _id: data._id || "",
      fullName: data.full_name || "",
      email: data.email || "",
      phone: data.phone_number || "",
      role: data.role || "",
    },
  });

  const {
    reset,
    setError,
    handleSubmit,
    formState: { errors },
  } = methods;

  useEffect(() => {
    reset({
      _id: data._id || "",
      fullName: data.full_name || "",
      email: data.email || "",
      phone: data.phone_number || "",
      role: data.role || "",
    });
  }, [data, reset]);

  const onSubmit = async (data) => {
    try {
      dispatch(updateUser(data));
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
        <button className={cx("close-btn")} onClick={onHide}>
          Cancelar
        </button>
        <button className={cx("submit-btn")}>Guardar cambios</button>
      </div>
    </FormProvider>
  );
};

export default EditUserForm;
