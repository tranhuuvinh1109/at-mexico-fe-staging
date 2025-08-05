import React, { useEffect, useState } from "react";
import classNames from "classnames/bind";
import Styles from "./Detail.module.scss";
import { useNavigate, useParams } from "react-router-dom";
import { IoArrowBackCircleOutline } from "react-icons/io5";
import axios from "axios";
import Image from "../../../components/Image/Image";
import { FiClipboard } from "react-icons/fi";
import { IoIosCheckmarkCircleOutline } from "react-icons/io";
import { MdErrorOutline } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllUsers,
  getDataCheck,
  updateStatus,
  updateViolation,
  updateViolationMex,
  updateViolationCodeMex,
  updateViolationCodeInter,
  updateViolationTypeMex,
  updateViolationTypeInter,
  getAllData,
  updateStatusDetect,
  updateViolationMexDetect,
  updateViolationCodeMexDetect,
  updateViolationCodeInterDetect,
  updateViolationDetect,
  updateViolationTypeMexDetect,
  updateViolationTypeInterDetect,
} from "../../../redux/slices/app";
import { IoClose } from "react-icons/io5";
import { CircularProgress } from "@mui/material";
import { FaPen } from "react-icons/fa";
import CustomSelectChange from "../../../components/CustomSelectChange/CustomSelectChange";
import CustomSelectViolation from "../../../components/CustomSelectViolation/CustomSelectViolation";

const cx = classNames.bind(Styles);

const ConfirmStatusModal = ({
  show,
  data,
  onHide,
  isLoading,
  status,
  setStatus,
  setData,
}) => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (show) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [show]);

  useEffect(() => {
    if (!isLoading) {
      onHide();
      setStatus("");
    }
  }, [isLoading]);

  const handleClose = async () => {
    try {
      dispatch(updateStatus(data, status));
      setData((prevData) =>
        prevData.map((item) => {
          if (item._id === data) {
            return {
              ...item,
              status: status,
            };
          }
          return item;
        })
      );
      setStatus("");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      className={cx("modal", show ? "show-modal" : "hidden-modal")}
      onClick={() => {
        onHide();
        setStatus("");
      }}
    >
      <div
        className={cx(
          "modal-container-confirm",
          show ? "slide-in" : "slide-out"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <span className={cx("modal-title")}>Editar</span>
        {isLoading ? (
          <div className={cx("loading")}>
            <CircularProgress />
          </div>
        ) : (
          <>
            <button
              className={cx("close-edit-btn")}
              onClick={() => {
                onHide();
                setStatus("");
              }}
            >
              <IoClose className={cx("close-icon")} />
            </button>

            <span>Confirmar cambios</span>

            <div className={cx("footer-btn")}>
              <button
                className={cx("cancel-btn")}
                onClick={() => {
                  onHide();
                  setStatus("");
                }}
              >
                Cancelar
              </button>
              <button className={cx("submit-btn")} onClick={handleClose}>
                Guardar cambios
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const ConfirmViolationModal = ({
  show,
  dataConfirm,
  onHide,
  isLoading,
  violation,
  setViolation,
  setData,
}) => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (show) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [show]);

  useEffect(() => {
    if (!isLoading) {
      onHide();
      setViolation("");
    }
  }, [isLoading]);

  const handleClose = async () => {
    try {
      dispatch(updateViolation(dataConfirm, violation));
      setData((prevData) =>
        prevData.map((item) => {
          if (item._id === dataConfirm) {
            return {
              ...item,
              detection_result: {
                ...item.detection_result,
                status: violation,
              },
            };
          }
          return item;
        })
      );
      setViolation("");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      className={cx("modal", show ? "show-modal" : "hidden-modal")}
      onClick={() => {
        onHide();
        setViolation("");
      }}
    >
      <div
        className={cx(
          "modal-container-confirm",
          show ? "slide-in" : "slide-out"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <span className={cx("modal-title")}>Editar</span>
        {isLoading ? (
          <div className={cx("loading")}>
            <CircularProgress />
          </div>
        ) : (
          <>
            <button
              className={cx("close-edit-btn")}
              onClick={() => {
                onHide();
                setViolation("");
              }}
            >
              <IoClose className={cx("close-icon")} />
            </button>

            <span>Confirmar cambios</span>

            <div className={cx("footer-btn")}>
              <button
                className={cx("cancel-btn")}
                onClick={() => {
                  onHide();
                  setViolation("");
                }}
              >
                Cancelar
              </button>
              <button className={cx("submit-btn")} onClick={handleClose}>
                Guardar cambios
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const ConfirmViolationMexModal = ({
  show,
  dataConfirm,
  onHide,
  isLoading,
  violation,
  setViolation,
  setData,
}) => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (show) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [show]);

  useEffect(() => {
    if (!isLoading) {
      onHide();
      setViolation("");
    }
  }, [isLoading]);

  const handleClose = async () => {
    try {
      dispatch(updateViolationMex(dataConfirm, violation));
      setData((prevData) =>
        prevData.map((item) => {
          if (item._id === dataConfirm) {
            return {
              ...item,
              detection_result: {
                ...item.detection_result,
                mex_status: violation,
              },
            };
          }
          return item;
        })
      );
      setViolation("");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      className={cx("modal", show ? "show-modal" : "hidden-modal")}
      onClick={() => {
        onHide();
        setViolation("");
      }}
    >
      <div
        className={cx(
          "modal-container-confirm",
          show ? "slide-in" : "slide-out"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <span className={cx("modal-title")}>Editar</span>
        {isLoading ? (
          <div className={cx("loading")}>
            <CircularProgress />
          </div>
        ) : (
          <>
            <button
              className={cx("close-edit-btn")}
              onClick={() => {
                onHide();
                setViolation("");
              }}
            >
              <IoClose className={cx("close-icon")} />
            </button>

            <span>Confirmar cambios</span>

            <div className={cx("footer-btn")}>
              <button
                className={cx("cancel-btn")}
                onClick={() => {
                  onHide();
                  setViolation("");
                }}
              >
                Cancelar
              </button>
              <button className={cx("submit-btn")} onClick={handleClose}>
                Guardar cambios
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const EditCodeInterModal = ({
  showEdit,
  dataEdit,
  onHideEdit,
  isLoading,
  setData,
}) => {
  const dispatch = useDispatch();
  const [checkedValues, setCheckedValues] = useState([]);

  const violationCode = [
    { name: "Código 5.1 - Publicidad / promoción" },
    { name: "Código 5.2 - Muestras gratuitas" },
    { name: "Código 5.3 - Descuentos/cupones" },
    { name: "Código 5.4 - Regalos" },
    { name: "Código 5.5 - Contacto con las madres" },
    {
      name: "WHA 58.32 - Declaraciones nutricionales y de propiedades saludables (SLM, promoción al público)",
    },
    {
      name: "WHA 63.23 - Declaraciones nutricionales y de propiedades saludables (AC, promoción al público)",
    },
    { name: "Código 9.2 - Etiquetado inadecuado / información faltante" },
    {
      name: "WHA 58.32 + WHA 61.20 - Advertencias sobre contaminación faltante y preparación (etiquetado)",
    },
    {
      name: "Código 9.1 + Código 9.2 - Idealización del producto o menoscabo de la lactancia materna (etiquetado)",
    },
    {
      name: "WHA 58.32 - Declaraciones nutricionales y de propiedades saludables (SLM, etiquetado)",
    },
    {
      name: "WHA 63.23 - Declaraciones nutricionales y de propiedades saludables (AC, etiquetado)",
    },
    { name: "Código 4.3 - MIE por empresa" },
    { name: "Código 4.2 - MIE / información inadecuada" },
    {
      name: "WHA 58.32 - MIE / Advertencia de contaminación faltante y preparación",
    },
    {
      name: "Código 4.2 - MIE / Idealización del producto o menoscabo de la lactancia materna",
    },
    { name: "Código 4.3 - MIE / Referencia a marcas" },
    {
      name: "WHA 58.32 - MIE / Declaraciones nutricionales y de propiedades saludables (SLM)",
    },
    {
      name: "WHA 63.23 - MIE / Declaraciones nutricionales y de propiedades saludables (AC)",
    },
    {
      name: "Código 7.2 - Información para el personal sanitario / idealización",
    },
    {
      name: "Código 7.2 - Información para el personal sanitario / información inadecuada",
    },
    {
      name: "WHA 58.32 - Información para el personal sanitario / Declaraciones nutricionales y de propiedades saludables (SLM)",
    },
    {
      name: "WHA 63.23 - Información para los profesionales sanitarios / Declaraciones nutricionales y de propiedades saludables (AC)",
    },
    {
      name: "Código 7.5; WHA49.15; WHA58.32 - Patrocinios / conflictos de intereses",
    },
    { name: "Recomendación de orientación 4 de la OMS de 2016" },
    { name: "Recomendación 4 de la OMS de 2016: Información inadecuada" },
    {
      name: "Recomendación 5 de la OMS de 2016 sobre etiquetado y envasado de productos de promoción cruzada",
    },
    {
      name: "Recomendación 5 de la OMS de 2016 sobre actividades de promoción cruzada",
    },
    { name: "Orientación de la OMS de 2016 Rec. 6 / Muestras" },
    { name: "Recomendación 6 de la OMS de 2016 sobre conflictos de intereses" },
  ];

  useEffect(() => {
    if (showEdit) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [showEdit]);

  useEffect(() => {
    if (!isLoading) {
      onHideEdit();
      setCheckedValues([]);
    }
  }, [isLoading]);

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;

    if (checked) {
      setCheckedValues((prev) => [...prev, value]);
    } else {
      setCheckedValues((prev) => prev.filter((item) => item !== value));
    }
  };

  const handleClose = async () => {
    try {
      console.log(checkedValues);
      dispatch(updateViolationCodeInter(dataEdit?._id, checkedValues));
      setData((prevData) =>
        prevData.map((item) => {
          if (item._id === dataEdit?._id) {
            return {
              ...item,
              detection_result: {
                ...item.detection_result,
                violation_code: checkedValues.map((item) => ({ name: item })),
              },
            };
          }
          return item;
        })
      );
      setCheckedValues([]);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      className={cx("modal", showEdit ? "show-modal" : "hidden-modal")}
      onClick={() => {
        onHideEdit();
        setCheckedValues([]);
      }}
    >
      <div
        className={cx("modal-container", showEdit ? "slide-in" : "slide-out")}
        onClick={(e) => e.stopPropagation()}
      >
        <span className={cx("modal-title")}>Editar</span>
        {isLoading ? (
          <div className={cx("loading")}>
            <CircularProgress />
          </div>
        ) : (
          <>
            <button
              className={cx("close-edit-btn")}
              onClick={() => {
                onHideEdit();
                setCheckedValues([]);
              }}
            >
              <IoClose className={cx("close-icon")} />
            </button>

            {violationCode?.map((item, index) => (
              <div key={index} className={cx("violation-code")}>
                <input
                  type="checkbox"
                  id={`checkbox-${index}`}
                  value={item.name}
                  onChange={handleCheckboxChange}
                  className={cx("checkbox-input")}
                />
                <label
                  htmlFor={`checkbox-${index}`}
                  className={cx("checkbox-label")}
                >
                  {item.name}
                </label>
              </div>
            ))}

            <div className={cx("footer-btn")}>
              <button
                className={cx("cancel-btn")}
                onClick={() => {
                  onHideEdit();
                  setCheckedValues([]);
                }}
              >
                Cancelar
              </button>
              <button className={cx("submit-btn")} onClick={handleClose}>
                Guardar cambios
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const EditTypeInterModal = ({
  showEdit,
  dataEdit,
  onHideEdit,
  isLoading,
  setData,
}) => {
  const dispatch = useDispatch();

  const [selectedViolations, setSelectedViolations] = useState([]);
  const violationTypes = [
    {
      _id: "66e92fe923475a4fa7e3d2e6",
      color: "#4A2256",
      name: "Promoción al público",
    },
    {
      _id: "66e92fe923475a4fa7e3d2e7",
      color: "#EEBA00",
      name: "Etiquetado (incluido el embalaje y la mensajería)",
    },
    {
      _id: "66e92fe923475a4fa7e3d2e8",
      color: "#0F62FE",
      name: "Información y educación (MIE)",
    },
    {
      _id: "66e92fe923475a4fa7e3d2e9",
      color: "#0097A0",
      name: "Información para el personal sanitario",
    },
    {
      _id: "66e92fe923475a4fa7e3d2ea",
      color: "#EF5DA8",
      name: "Patrocinios / Conflictos de intereses",
    },
    {
      _id: "66e92fe923475a4fa7e3d2eb",
      color: "#F37422",
      name: "Guía de la OMS de 2016 (AC)",
    },
  ];

  useEffect(() => {
    if (showEdit) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [showEdit]);

  useEffect(() => {
    if (!isLoading) {
      onHideEdit();
      setSelectedViolations([]);
    }
  }, [isLoading]);

  const handleCheckboxChange = (e, violation) => {
    if (e.target.checked) {
      setSelectedViolations([...selectedViolations, violation]);
    } else {
      setSelectedViolations(
        selectedViolations.filter(
          (selected) => selected.name !== violation.name
        )
      );
    }
  };

  const handleClose = async () => {
    try {
      dispatch(updateViolationTypeInter(dataEdit?._id, selectedViolations));
      setData((prevData) =>
        prevData.map((item) => {
          if (item._id === dataEdit?._id) {
            return {
              ...item,
              detection_result: {
                ...item.detection_result,
                violation_types: selectedViolations,
              },
            };
          }
          return item;
        })
      );
      setSelectedViolations([]);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      className={cx("modal", showEdit ? "show-modal" : "hidden-modal")}
      onClick={() => {
        onHideEdit();
        setSelectedViolations([]);
      }}
    >
      <div
        className={cx("modal-container", showEdit ? "slide-in" : "slide-out")}
        onClick={(e) => e.stopPropagation()}
      >
        <span className={cx("modal-title")}>Editar</span>
        {isLoading ? (
          <div className={cx("loading")}>
            <CircularProgress />
          </div>
        ) : (
          <>
            <button
              className={cx("close-edit-btn")}
              onClick={() => {
                onHideEdit();
                setSelectedViolations([]);
              }}
            >
              <IoClose className={cx("close-icon")} />
            </button>

            {violationTypes?.map((item, index) => (
              <div key={index} className={cx("violation-code")}>
                <input
                  type="checkbox"
                  id={`checkbox-${index}`}
                  onChange={(e) => handleCheckboxChange(e, item)}
                  className={cx("checkbox-input")}
                />
                <label
                  htmlFor={`checkbox-${index}`}
                  className={cx("checkbox-label")}
                >
                  {item.name}
                </label>
              </div>
            ))}

            <div className={cx("footer-btn")}>
              <button
                className={cx("cancel-btn")}
                onClick={() => {
                  onHideEdit();
                  setSelectedViolations([]);
                }}
              >
                Cancelar
              </button>
              <button className={cx("submit-btn")} onClick={handleClose}>
                Guardar cambios
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const EditCodeMexModal = ({
  showEdit,
  dataEdit,
  onHideEdit,
  isLoading,
  setData,
}) => {
  const dispatch = useDispatch();
  const [checkedValues, setCheckedValues] = useState([]);
  const violationCode = [
    {
      name: "Ley General de la Alimentación Adecuada y Sostenible 2024 Artículo 14 y las reglamentaciones pertinentes",
    },
  ];

  useEffect(() => {
    if (showEdit) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [showEdit]);

  useEffect(() => {
    if (!isLoading) {
      onHideEdit();
      setCheckedValues([]);
    }
  }, [isLoading]);

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;

    if (checked) {
      setCheckedValues((prev) => [...prev, value]);
    } else {
      setCheckedValues((prev) => prev.filter((item) => item !== value));
    }
  };

  const handleClose = async () => {
    try {
      dispatch(updateViolationCodeMex(dataEdit?._id, checkedValues));
      setData((prevData) =>
        prevData.map((item) => {
          if (item._id === dataEdit?._id) {
            return {
              ...item,
              detection_result: {
                ...item.detection_result,
                mex_violation_code: checkedValues,
              },
            };
          }
          return item;
        })
      );
      setCheckedValues([]);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      className={cx("modal", showEdit ? "show-modal" : "hidden-modal")}
      onClick={() => {
        onHideEdit();
        setCheckedValues([]);
      }}
    >
      <div
        className={cx("modal-container", showEdit ? "slide-in" : "slide-out")}
        onClick={(e) => e.stopPropagation()}
      >
        <span className={cx("modal-title")}>Editar</span>
        {isLoading ? (
          <div className={cx("loading")}>
            <CircularProgress />
          </div>
        ) : (
          <>
            <button
              className={cx("close-edit-btn")}
              onClick={() => {
                onHideEdit();
                setCheckedValues([]);
              }}
            >
              <IoClose className={cx("close-icon")} />
            </button>

            {violationCode?.map((item, index) => (
              <div key={index} className={cx("violation-code")}>
                <input
                  type="checkbox"
                  id={`checkbox-${index}`}
                  value={item.name}
                  onChange={handleCheckboxChange}
                  className={cx("checkbox-input")}
                />
                <label
                  htmlFor={`checkbox-${index}`}
                  className={cx("checkbox-label")}
                >
                  {item.name}
                </label>
              </div>
            ))}

            <div className={cx("footer-btn")}>
              <button
                className={cx("cancel-btn")}
                onClick={() => {
                  onHideEdit();
                  setCheckedValues([]);
                }}
              >
                Cancelar
              </button>
              <button className={cx("submit-btn")} onClick={handleClose}>
                Guardar cambios
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const EditTypeMexModal = ({
  showEdit,
  dataEdit,
  onHideEdit,
  isLoading,
  setData,
}) => {
  const dispatch = useDispatch();

  const [selectedViolations, setSelectedViolations] = useState([]);
  const violationTypes = [
    {
      _id: "66e92fe923475a4fa7e3d2e6",
      color: "#4A2256",
      name: "Promoción al público",
    },
    {
      _id: "66e92fe923475a4fa7e3d2e7",
      color: "#EEBA00",
      name: "Etiquetado (incluido el embalaje y la mensajería)",
    },
    {
      _id: "66e92fe923475a4fa7e3d2e8",
      color: "#0F62FE",
      name: "Información y educación (MIE)",
    },
    {
      _id: "66e92fe923475a4fa7e3d2e9",
      color: "#0097A0",
      name: "Información para el personal sanitario",
    },
    {
      _id: "66e92fe923475a4fa7e3d2ea",
      color: "#EF5DA8",
      name: "Patrocinios / Conflictos de intereses",
    },
    {
      _id: "66e92fe923475a4fa7e3d2eb",
      color: "#F37422",
      name: "Alimentos complementarios (AC)",
    },
  ];

  useEffect(() => {
    if (showEdit) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [showEdit]);

  useEffect(() => {
    if (!isLoading) {
      onHideEdit();
      setSelectedViolations([]);
    }
  }, [isLoading]);

  const handleCheckboxChange = (e, violation) => {
    if (e.target.checked) {
      setSelectedViolations([...selectedViolations, violation]);
    } else {
      setSelectedViolations(
        selectedViolations.filter(
          (selected) => selected.name !== violation.name
        )
      );
    }
  };

  const handleClose = async () => {
    try {
      dispatch(updateViolationTypeMex(dataEdit?._id, selectedViolations));
      setData((prevData) =>
        prevData.map((item) => {
          if (item._id === dataEdit?._id) {
            return {
              ...item,
              detection_result: {
                ...item.detection_result,
                mex_violation_types: selectedViolations,
              },
            };
          }
          return item;
        })
      );
      setSelectedViolations([]);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      className={cx("modal", showEdit ? "show-modal" : "hidden-modal")}
      onClick={() => {
        onHideEdit();
        setSelectedViolations([]);
      }}
    >
      <div
        className={cx("modal-container", showEdit ? "slide-in" : "slide-out")}
        onClick={(e) => e.stopPropagation()}
      >
        <span className={cx("modal-title")}>Editar</span>
        {isLoading ? (
          <div className={cx("loading")}>
            <CircularProgress />
          </div>
        ) : (
          <>
            <button
              className={cx("close-edit-btn")}
              onClick={() => {
                onHideEdit();
                setSelectedViolations([]);
              }}
            >
              <IoClose className={cx("close-icon")} />
            </button>

            {violationTypes?.map((item, index) => (
              <div key={index} className={cx("violation-code")}>
                <input
                  type="checkbox"
                  id={`checkbox-${index}`}
                  onChange={(e) => handleCheckboxChange(e, item)}
                  className={cx("checkbox-input")}
                />
                <label
                  htmlFor={`checkbox-${index}`}
                  className={cx("checkbox-label")}
                >
                  {item.name}
                </label>
              </div>
            ))}

            <div className={cx("footer-btn")}>
              <button
                className={cx("cancel-btn")}
                onClick={() => {
                  onHideEdit();
                  setSelectedViolations([]);
                }}
              >
                Cancelar
              </button>
              <button className={cx("submit-btn")} onClick={handleClose}>
                Guardar cambios
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const EditCodeInterDetectModal = ({
  showEdit,
  data,
  onHideEdit,
  isLoading,
  setAllData,
}) => {
  const dispatch = useDispatch();
  const [checkedValues, setCheckedValues] = useState([]);

  const violationCode = [
    { name: "Código 5.1 - Publicidad / promoción" },
    { name: "Código 5.2 - Muestras gratuitas" },
    { name: "Código 5.3 - Descuentos/cupones" },
    { name: "Código 5.4 - Regalos" },
    { name: "Código 5.5 - Contacto con las madres" },
    {
      name: "WHA 58.32 - Declaraciones nutricionales y de propiedades saludables (SLM, promoción al público)",
    },
    {
      name: "WHA 63.23 - Declaraciones nutricionales y de propiedades saludables (AC, promoción al público)",
    },
    { name: "Código 9.2 - Etiquetado inadecuado / información faltante" },
    {
      name: "WHA 58.32 + WHA 61.20 - Advertencias sobre contaminación faltante y preparación (etiquetado)",
    },
    {
      name: "Código 9.1 + Código 9.2 - Idealización del producto o menoscabo de la lactancia materna (etiquetado)",
    },
    {
      name: "WHA 58.32 - Declaraciones nutricionales y de propiedades saludables (SLM, etiquetado)",
    },
    {
      name: "WHA 63.23 - Declaraciones nutricionales y de propiedades saludables (AC, etiquetado)",
    },
    { name: "Código 4.3 - MIE por empresa" },
    { name: "Código 4.2 - MIE / información inadecuada" },
    {
      name: "WHA 58.32 - MIE / Advertencia de contaminación faltante y preparación",
    },
    {
      name: "Código 4.2 - MIE / Idealización del producto o menoscabo de la lactancia materna",
    },
    { name: "Código 4.3 - MIE / Referencia a marcas" },
    {
      name: "WHA 58.32 - MIE / Declaraciones nutricionales y de propiedades saludables (SLM)",
    },
    {
      name: "WHA 63.23 - MIE / Declaraciones nutricionales y de propiedades saludables (AC)",
    },
    {
      name: "Código 7.2 - Información para el personal sanitario / idealización",
    },
    {
      name: "Código 7.2 - Información para el personal sanitario / información inadecuada",
    },
    {
      name: "WHA 58.32 - Información para el personal sanitario / Declaraciones nutricionales y de propiedades saludables (SLM)",
    },
    {
      name: "WHA 63.23 - Información para los profesionales sanitarios / Declaraciones nutricionales y de propiedades saludables (AC)",
    },
    {
      name: "Código 7.5; WHA49.15; WHA58.32 - Patrocinios / conflictos de intereses",
    },
    { name: "Recomendación de orientación 4 de la OMS de 2016" },
    { name: "Recomendación 4 de la OMS de 2016: Información inadecuada" },
    {
      name: "Recomendación 5 de la OMS de 2016 sobre etiquetado y envasado de productos de promoción cruzada",
    },
    {
      name: "Recomendación 5 de la OMS de 2016 sobre actividades de promoción cruzada",
    },
    { name: "Orientación de la OMS de 2016 Rec. 6 / Muestras" },
    { name: "Recomendación 6 de la OMS de 2016 sobre conflictos de intereses" },
  ];

  useEffect(() => {
    if (showEdit) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [showEdit]);

  useEffect(() => {
    if (!isLoading) {
      onHideEdit();
      setCheckedValues([]);
    }
  }, [isLoading]);

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;

    if (checked) {
      setCheckedValues((prev) => [...prev, value]);
    } else {
      setCheckedValues((prev) => prev.filter((item) => item !== value));
    }
  };

  const handleClose = async () => {
    try {
      dispatch(updateViolationCodeInterDetect(data?._id, checkedValues));
      setAllData((prevData) =>
        prevData.map((item) => {
          if (item._id === data?._id) {
            return {
              ...item,
              detection_result: {
                ...item.detection_result,
                violation_code: checkedValues.map((item) => ({ name: item })),
              },
            };
          }
          return item;
        })
      );
      setCheckedValues([]);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      className={cx("modal", showEdit ? "show-modal" : "hidden-modal")}
      onClick={() => {
        onHideEdit();
        setCheckedValues([]);
      }}
    >
      <div
        className={cx("modal-container", showEdit ? "slide-in" : "slide-out")}
        onClick={(e) => e.stopPropagation()}
      >
        <span className={cx("modal-title")}>Editar</span>
        {isLoading ? (
          <div className={cx("loading")}>
            <CircularProgress />
          </div>
        ) : (
          <>
            <button
              className={cx("close-edit-btn")}
              onClick={() => {
                onHideEdit();
                setCheckedValues([]);
              }}
            >
              <IoClose className={cx("close-icon")} />
            </button>

            {violationCode?.map((item, index) => (
              <div key={index} className={cx("violation-code")}>
                <input
                  type="checkbox"
                  id={`checkbox-${index}`}
                  value={item.name}
                  onChange={handleCheckboxChange}
                  className={cx("checkbox-input")}
                />
                <label
                  htmlFor={`checkbox-${index}`}
                  className={cx("checkbox-label")}
                >
                  {item.name}
                </label>
              </div>
            ))}

            <div className={cx("footer-btn")}>
              <button
                className={cx("cancel-btn")}
                onClick={() => {
                  onHideEdit();
                  setCheckedValues([]);
                }}
              >
                Cancelar
              </button>
              <button className={cx("submit-btn")} onClick={handleClose}>
                Guardar cambios
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const EditTypeInterDetectModal = ({
  showEdit,
  data,
  onHideEdit,
  isLoading,
  setAllData,
}) => {
  const dispatch = useDispatch();

  const [selectedViolations, setSelectedViolations] = useState([]);
  const violationTypes = [
    {
      _id: "66e92fe923475a4fa7e3d2e6",
      color: "#4A2256",
      name: "Promoción al público",
    },
    {
      _id: "66e92fe923475a4fa7e3d2e7",
      color: "#EEBA00",
      name: "Etiquetado (incluido el embalaje y la mensajería)",
    },
    {
      _id: "66e92fe923475a4fa7e3d2e8",
      color: "#0F62FE",
      name: "Información y educación (MIE)",
    },
    {
      _id: "66e92fe923475a4fa7e3d2e9",
      color: "#0097A0",
      name: "Información para el personal sanitario",
    },
    {
      _id: "66e92fe923475a4fa7e3d2ea",
      color: "#EF5DA8",
      name: "Patrocinios / Conflictos de intereses",
    },
    {
      _id: "66e92fe923475a4fa7e3d2eb",
      color: "#F37422",
      name: "Guía de la OMS de 2016 (AC)",
    },
  ];

  useEffect(() => {
    if (showEdit) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [showEdit]);

  useEffect(() => {
    if (!isLoading) {
      onHideEdit();
      setSelectedViolations([]);
    }
  }, [isLoading]);

  const handleCheckboxChange = (e, violation) => {
    if (e.target.checked) {
      setSelectedViolations([...selectedViolations, violation]);
    } else {
      setSelectedViolations(
        selectedViolations.filter(
          (selected) => selected.name !== violation.name
        )
      );
    }
  };

  const handleClose = async () => {
    try {
      dispatch(updateViolationTypeInterDetect(data?._id, selectedViolations));
      setAllData((prevData) =>
        prevData.map((item) => {
          if (item._id === data?._id) {
            return {
              ...item,
              detection_result: {
                ...item.detection_result,
                violation_types: selectedViolations,
              },
            };
          }
          return item;
        })
      );
      setSelectedViolations([]);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      className={cx("modal", showEdit ? "show-modal" : "hidden-modal")}
      onClick={() => {
        onHideEdit();
        setSelectedViolations([]);
      }}
    >
      <div
        className={cx("modal-container", showEdit ? "slide-in" : "slide-out")}
        onClick={(e) => e.stopPropagation()}
      >
        <span className={cx("modal-title")}>Editar</span>
        {isLoading ? (
          <div className={cx("loading")}>
            <CircularProgress />
          </div>
        ) : (
          <>
            <button
              className={cx("close-edit-btn")}
              onClick={() => {
                onHideEdit();
                setSelectedViolations([]);
              }}
            >
              <IoClose className={cx("close-icon")} />
            </button>

            {violationTypes?.map((item, index) => (
              <div key={index} className={cx("violation-code")}>
                <input
                  type="checkbox"
                  id={`checkbox-${index}`}
                  onChange={(e) => handleCheckboxChange(e, item)}
                  className={cx("checkbox-input")}
                />
                <label
                  htmlFor={`checkbox-${index}`}
                  className={cx("checkbox-label")}
                >
                  {item.name}
                </label>
              </div>
            ))}

            <div className={cx("footer-btn")}>
              <button
                className={cx("cancel-btn")}
                onClick={() => {
                  onHideEdit();
                  setSelectedViolations([]);
                }}
              >
                Cancelar
              </button>
              <button className={cx("submit-btn")} onClick={handleClose}>
                Guardar cambios
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const EditCodeMexDetectModal = ({
  showEdit,
  data,
  onHideEdit,
  isLoading,
  setAllData,
}) => {
  const dispatch = useDispatch();
  const [checkedValues, setCheckedValues] = useState([]);
  const violationCode = [
    {
      name: "Ley General de la Alimentación Adecuada y Sostenible 2024 Artículo 14 y las reglamentaciones pertinentes",
    },
  ];

  useEffect(() => {
    if (showEdit) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [showEdit]);

  useEffect(() => {
    if (!isLoading) {
      onHideEdit();
      setCheckedValues([]);
    }
  }, [isLoading]);

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;

    if (checked) {
      setCheckedValues((prev) => [...prev, value]);
    } else {
      setCheckedValues((prev) => prev.filter((item) => item !== value));
    }
  };

  const handleClose = async () => {
    try {
      dispatch(updateViolationCodeMexDetect(data?._id, checkedValues));
      setAllData((prevData) =>
        prevData.map((item) => {
          if (item._id === data?._id) {
            return {
              ...item,
              detection_result: {
                ...item.detection_result,
                mex_violation_code: checkedValues,
              },
            };
          }
          return item;
        })
      );
      setCheckedValues([]);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      className={cx("modal", showEdit ? "show-modal" : "hidden-modal")}
      onClick={() => {
        onHideEdit();
        setCheckedValues([]);
      }}
    >
      <div
        className={cx("modal-container", showEdit ? "slide-in" : "slide-out")}
        onClick={(e) => e.stopPropagation()}
      >
        <span className={cx("modal-title")}>Editar</span>
        {isLoading ? (
          <div className={cx("loading")}>
            <CircularProgress />
          </div>
        ) : (
          <>
            <button
              className={cx("close-edit-btn")}
              onClick={() => {
                onHideEdit();
                setCheckedValues([]);
              }}
            >
              <IoClose className={cx("close-icon")} />
            </button>

            {violationCode?.map((item, index) => (
              <div key={index} className={cx("violation-code")}>
                <input
                  type="checkbox"
                  id={`checkbox-${index}`}
                  value={item.name}
                  onChange={handleCheckboxChange}
                  className={cx("checkbox-input")}
                />
                <label
                  htmlFor={`checkbox-${index}`}
                  className={cx("checkbox-label")}
                >
                  {item.name}
                </label>
              </div>
            ))}

            <div className={cx("footer-btn")}>
              <button
                className={cx("cancel-btn")}
                onClick={() => {
                  onHideEdit();
                  setCheckedValues([]);
                }}
              >
                Cancelar
              </button>
              <button className={cx("submit-btn")} onClick={handleClose}>
                Guardar cambios
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const EditTypeMexDetectModal = ({
  showEdit,
  data,
  onHideEdit,
  isLoading,
  setAllData,
}) => {
  const dispatch = useDispatch();

  const [selectedViolations, setSelectedViolations] = useState([]);
  const violationTypes = [
    {
      _id: "66e92fe923475a4fa7e3d2e6",
      color: "#4A2256",
      name: "Promoción al público",
    },
    {
      _id: "66e92fe923475a4fa7e3d2e7",
      color: "#EEBA00",
      name: "Etiquetado (incluido el embalaje y la mensajería)",
    },
    {
      _id: "66e92fe923475a4fa7e3d2e8",
      color: "#0F62FE",
      name: "Información y educación (MIE)",
    },
    {
      _id: "66e92fe923475a4fa7e3d2e9",
      color: "#0097A0",
      name: "Información para el personal sanitario",
    },
    {
      _id: "66e92fe923475a4fa7e3d2ea",
      color: "#EF5DA8",
      name: "Patrocinios / Conflictos de intereses",
    },
    {
      _id: "66e92fe923475a4fa7e3d2eb",
      color: "#F37422",
      name: "Alimentos complementarios (AC)",
    },
  ];

  useEffect(() => {
    if (showEdit) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [showEdit]);

  useEffect(() => {
    if (!isLoading) {
      onHideEdit();
      setSelectedViolations([]);
    }
  }, [isLoading]);

  const handleCheckboxChange = (e, violation) => {
    if (e.target.checked) {
      setSelectedViolations([...selectedViolations, violation]);
    } else {
      setSelectedViolations(
        selectedViolations.filter(
          (selected) => selected.name !== violation.name
        )
      );
    }
  };

  const handleClose = async () => {
    try {
      dispatch(updateViolationTypeMexDetect(data?._id, selectedViolations));
      setAllData((prevData) =>
        prevData.map((item) => {
          if (item._id === data?._id) {
            return {
              ...item,
              detection_result: {
                ...item.detection_result,
                mex_violation_types: selectedViolations,
              },
            };
          }
          return item;
        })
      );
      setSelectedViolations([]);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      className={cx("modal", showEdit ? "show-modal" : "hidden-modal")}
      onClick={() => {
        onHideEdit();
        setSelectedViolations([]);
      }}
    >
      <div
        className={cx("modal-container", showEdit ? "slide-in" : "slide-out")}
        onClick={(e) => e.stopPropagation()}
      >
        <span className={cx("modal-title")}>Editar</span>
        {isLoading ? (
          <div className={cx("loading")}>
            <CircularProgress />
          </div>
        ) : (
          <>
            <button
              className={cx("close-edit-btn")}
              onClick={() => {
                onHideEdit();
                setSelectedViolations([]);
              }}
            >
              <IoClose className={cx("close-icon")} />
            </button>

            {violationTypes?.map((item, index) => (
              <div key={index} className={cx("violation-code")}>
                <input
                  type="checkbox"
                  id={`checkbox-${index}`}
                  onChange={(e) => handleCheckboxChange(e, item)}
                  className={cx("checkbox-input")}
                />
                <label
                  htmlFor={`checkbox-${index}`}
                  className={cx("checkbox-label")}
                >
                  {item.name}
                </label>
              </div>
            ))}

            <div className={cx("footer-btn")}>
              <button
                className={cx("cancel-btn")}
                onClick={() => {
                  onHideEdit();
                  setSelectedViolations([]);
                }}
              >
                Cancelar
              </button>
              <button className={cx("submit-btn")} onClick={handleClose}>
                Guardar cambios
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const ConfirmStatusDetectModal = ({
  show,
  data,
  onHide,
  isLoading,
  status,
  setStatus,
  setAllData,
}) => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (show) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [show]);

  useEffect(() => {
    if (!isLoading) {
      onHide();
      setStatus("");
    }
  }, [isLoading]);

  const handleClose = async () => {
    try {
      dispatch(updateStatusDetect(data, status));
      setAllData((prevData) =>
        prevData.map((item) => {
          if (item._id === data) {
            return {
              ...item,
              status: status,
            };
          }
          return item;
        })
      );
      setStatus("");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      className={cx("modal", show ? "show-modal" : "hidden-modal")}
      onClick={() => {
        onHide();
        setStatus("");
      }}
    >
      <div
        className={cx(
          "modal-container-confirm",
          show ? "slide-in" : "slide-out"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <span className={cx("modal-title")}>Editar</span>
        {isLoading ? (
          <div className={cx("loading")}>
            <CircularProgress />
          </div>
        ) : (
          <>
            <button
              className={cx("close-edit-btn")}
              onClick={() => {
                onHide();
                setStatus("");
              }}
            >
              <IoClose className={cx("close-icon")} />
            </button>

            <span>Confirmar cambios</span>

            <div className={cx("footer-btn")}>
              <button
                className={cx("cancel-btn")}
                onClick={() => {
                  onHide();
                  setStatus("");
                }}
              >
                Cancelar
              </button>
              <button className={cx("submit-btn")} onClick={handleClose}>
                Guardar cambios
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const ConfirmViolationDetectModal = ({
  show,
  data,
  onHide,
  isLoading,
  violation,
  setViolation,
  setAllData,
}) => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (show) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [show]);

  useEffect(() => {
    if (!isLoading) {
      onHide();
      setViolation("");
    }
  }, [isLoading]);

  const handleClose = async () => {
    try {
      dispatch(updateViolationDetect(data, violation));
      setAllData((prevData) =>
        prevData.map((item) => {
          if (item._id === data) {
            return {
              ...item,
              detection_result: {
                ...item.detection_result,
                status: violation,
              },
            };
          }
          return item;
        })
      );
      setViolation("");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      className={cx("modal", show ? "show-modal" : "hidden-modal")}
      onClick={() => {
        onHide();
        setViolation("");
      }}
    >
      <div
        className={cx(
          "modal-container-confirm",
          show ? "slide-in" : "slide-out"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <span className={cx("modal-title")}>Editar</span>
        {isLoading ? (
          <div className={cx("loading")}>
            <CircularProgress />
          </div>
        ) : (
          <>
            <button
              className={cx("close-edit-btn")}
              onClick={() => {
                onHide();
                setViolation("");
              }}
            >
              <IoClose className={cx("close-icon")} />
            </button>

            <span>Confirmar cambios</span>

            <div className={cx("footer-btn")}>
              <button
                className={cx("cancel-btn")}
                onClick={() => {
                  onHide();
                  setViolation("");
                }}
              >
                Cancelar
              </button>
              <button className={cx("submit-btn")} onClick={handleClose}>
                Guardar cambios
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const ConfirmViolationDetectMexModal = ({
  show,
  data,
  onHide,
  isLoading,
  violation,
  setViolation,
  setAllData,
}) => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (show) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [show]);

  useEffect(() => {
    if (!isLoading) {
      onHide();
      setViolation("");
    }
  }, [isLoading]);

  const handleClose = async () => {
    try {
      dispatch(updateViolationMexDetect(data, violation));
      setAllData((prevData) =>
        prevData.map((item) => {
          if (item._id === data) {
            return {
              ...item,
              detection_result: {
                ...item.detection_result,
                mex_status: violation,
              },
            };
          }
          return item;
        })
      );
      setViolation("");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      className={cx("modal", show ? "show-modal" : "hidden-modal")}
      onClick={() => {
        onHide();
        setViolation("");
      }}
    >
      <div
        className={cx(
          "modal-container-confirm",
          show ? "slide-in" : "slide-out"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <span className={cx("modal-title")}>Editar</span>
        {isLoading ? (
          <div className={cx("loading")}>
            <CircularProgress />
          </div>
        ) : (
          <>
            <button
              className={cx("close-edit-btn")}
              onClick={() => {
                onHide();
                setViolation("");
              }}
            >
              <IoClose className={cx("close-icon")} />
            </button>

            <span>Confirmar cambios</span>

            <div className={cx("footer-btn")}>
              <button
                className={cx("cancel-btn")}
                onClick={() => {
                  onHide();
                  setViolation("");
                }}
              >
                Cancelar
              </button>
              <button className={cx("submit-btn")} onClick={handleClose}>
                Guardar cambios
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const Detail = () => {

    useEffect(() => {
      window.scrollTo(0, 0);
    }, []);

  const dispatch = useDispatch();

  const [dataVerified, setDataVerified] = useState([]);
  const [dataDetect, setDataDetect] = useState([]);
  const [isCopy, setIsCopy] = useState(false);
  const [isSuccess, setIsSuccess] = useState(true);

  const {
    dataCheck,
    isLoadingViolationCodeInter,
    isLoadingViolationTypeInter,
    isLoadingViolationCodeMex,
    isLoadingViolationTypeMex,
    statusViolation,
    isLoadingViolation,
    isLoadingViolationMex,
    isLoadingUpdateStatus,
    data,
    isLoadingViolationCodeInterDetect,
    isLoadingViolationTypeInterDetect,
    isLoadingViolationCodeMexDetect,
    isLoadingViolationTypeMexDetect,
    statusViolationDetect,
    isLoadingViolationDetect,
    isLoadingViolationMexDetect,
    isLoadingUpdateStatusDetect,
  } = useSelector((state) => state.app);
  const { isLoggedIn, role } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(getAllUsers());
  }, []);

  useEffect(() => {
    dispatch(getDataCheck());
  }, [statusViolation]);

  useEffect(() => {
    if (dataCheck) {
      setDataVerified(dataCheck);
    }
  }, [dataCheck]);

  useEffect(() => {
    dispatch(getAllData());
  }, [statusViolationDetect]);

  useEffect(() => {
    if (data) {
      setDataDetect(data);
    }
  }, [data]);

  const navigate = useNavigate();
  const { id } = useParams();

  const [showEdit, setShowEdit] = useState(false);
  const [showEditType, setShowEditType] = useState(false);
  const [showEditMex, setShowEditMex] = useState(false);
  const [showEditMexType, setShowEditMexType] = useState(false);
  const [dataEdit, setDataEdit] = useState({});
  const [status, setStatus] = useState("");
  const [statusData, setStatusData] = useState("");
  const [showStatus, setShowStatus] = useState(false);
  const [violation, setViolation] = useState("");
  const [violationData, setViolationData] = useState("");
  const [showConfirmViolation, setShowConfirmViolation] = useState(false);
  const [violationMex, setViolationMex] = useState("");
  const [violationMexData, setViolationMexData] = useState("");
  const [showConfirmViolationMex, setShowConfirmViolationMex] = useState(false);

  const [isShowMore, setIsShowMore] = useState(false);

  const selectStatus =
    role === "SUPERVISOR"
      ? ["Pendiente", "Revisada"]
      : ["Publicar", "Pendiente", "Revisada"];

  const violationType = ["Detectada", "No Detectada", "Dudosa"];

  const displayViolationType = (data) => {
    const uniqueViolationCodes = [
      ...new Map(data?.map((item) => [item.name, item])).values(),
    ];
    return (
      <>
        {uniqueViolationCodes.map((value, index) => (
          <div
            className={cx("updata-form")}
            key={index}
            // style={{ color: value.color }}
          >
            {value.name}
          </div>
        ))}
      </>
    );
  };

  const itemDetail = dataVerified.filter((item) => item._id === id)[0]
    ? dataVerified.filter((item) => item._id === id)[0]
    : dataDetect.filter((item) => item._id === id)[0];

  const statusDetail = dataVerified.filter((item) => item._id === id)[0]
    ? "Verified"
    : "Detect";

  const formatData = (data) => {
    return data.split("\n").map((item, index) => (
      <React.Fragment key={index}>
        {item}
        <br />
      </React.Fragment>
    ));
  };

  const coverTimestampToDate = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toISOString().split("T")[0];
  };

  const handleClickCopy = (link) => {
    const linkToCopy = link;

    setIsCopy(true);
    navigator.clipboard
      .writeText(linkToCopy)
      .then(() => {
        setTimeout(() => setIsCopy(false), 5000);
      })
      .catch((err) => {
        setIsSuccess(false);
      });
  };

  const handleChangeStatus = (data, status) => {
    setStatusData(data._id);
    setStatus(status);
    setShowStatus(true);
  };

  const handleChangeViolation = (data, violation) => {
    setViolationData(data._id);
    setViolation(violation);
    setShowConfirmViolation(true);
  };

  const handleChangeMexViolation = (data, violation) => {
    setViolationMexData(data._id);
    setViolationMex(violation);
    setShowConfirmViolationMex(true);
  };

  const handleEdit = (data) => {
    setShowEdit(true);
    setDataEdit(data);
  };

  const handleEditType = (data) => {
    setShowEditType(true);
    setDataEdit(data);
  };

  const handleEditMex = (data) => {
    setShowEditMex(true);
    setDataEdit(data);
  };

  const handleEditMexType = (data) => {
    setShowEditMexType(true);
    setDataEdit(data);
  };

  return (
    <>
      <div className={cx("wrapper")}>
        <div className={cx("header")}>
          <button className={cx("back-btn")} onClick={() => navigate(-1)}>
            <IoArrowBackCircleOutline className={cx("back-icon")} />
          </button>
          <span className={cx("header-title")}>DETALLE</span>
        </div>

        <div className={cx("img-container")}>
          <Image
            src={itemDetail?.image}
            alt={itemDetail?._id}
            className={cx("img-item")}
          />
        </div>

        <span className={cx("detail-title")}>{itemDetail?.brand.name}</span>

        <div className={cx("detail-content")}>
          {itemDetail ? (
            isShowMore ? (
              <>
                <div>{formatData(itemDetail?.caption)}</div>
                <button
                  className={cx("show-more")}
                  onClick={() => setIsShowMore(false)}
                >
                  Mostrar menos
                </button>
              </>
            ) : (
              <>
                <div>{formatData(itemDetail?.caption.slice(0, 200))}...</div>
                <button
                  className={cx("show-more")}
                  onClick={() => setIsShowMore(true)}
                >
                  Mostrar más
                </button>
              </>
            )
          ) : (
            ""
          )}
        </div>

        <div className={cx("content-info")}>
          <span className={cx("content-info-text")}>DETALLES</span>
          <span
            className={cx("content-info-copy")}
            onClick={() => handleClickCopy(itemDetail?.link)}
          >
            Copiar enlace{" "}
            <FiClipboard className={cx("content-info-copy-item")} />
          </span>
        </div>

        <div className={cx("detail-date")}>
          Fecha de rastreo:{" "}
          <span className={cx("detail-violation")}>
            {itemDetail
              ? coverTimestampToDate(itemDetail?.detection_result.crawl_date)
              : ""}
          </span>
        </div>

        <div className={cx("detail-date")}>
          Fecha de publicación:{" "}
          <span className={cx("detail-violation")}>
            {itemDetail ? coverTimestampToDate(itemDetail?.published_date) : ""}
          </span>
        </div>

        <div className={cx("detail-error")}>
          <span className={cx("content-info")}>
            VERIFICACIÓN DE INFRACCIONES
          </span>
          {role === "OPERATOR" || role === "SUPERVISOR" ? (
            <>
              <div className={cx("detail-date", "review")}>
                <span>Revisión</span>
                <div className={cx("review-input")}>
                  <CustomSelectChange
                    options={selectStatus}
                    selected={itemDetail?.status}
                    onChange={(status) =>
                      handleChangeStatus(itemDetail, status)
                    }
                  />
                </div>
              </div>
              <div className={cx("detail-date")}>
                <div className={cx("review")}>
                  <span>Legislación Internacional</span>
                  <div className={cx("review-input")}>
                    <CustomSelectViolation
                      options={violationType}
                      selected={itemDetail?.detection_result.status}
                      onChange={(violation) =>
                        handleChangeViolation(itemDetail, violation)
                      }
                    />
                  </div>
                </div>
                <div className={cx("detail-code")}>
                  {itemDetail?.detection_result.status === "VIOLATION" ||
                  itemDetail?.detection_result.status === "Detectada" ? (
                    <>
                      <div className={cx("detail-code-header")}>
                        <span>Artículos</span>
                        <button
                          className={cx("edit-btn")}
                          onClick={() => handleEdit(itemDetail)}
                        >
                          <FaPen className={cx("edit-icon")} />
                        </button>
                      </div>

                      {itemDetail?.detection_result.violation_code.map(
                        (value, index) => (
                          <div className={cx("updata-form")} key={index}>
                            {value.name}
                          </div>
                        )
                      )}
                    </>
                  ) : (
                    <div className={cx("detail-code-header")}>
                      <span>Artículos</span>
                    </div>
                  )}
                </div>
                <div className={cx("detail-types")}>
                  {itemDetail?.detection_result.status === "VIOLATION" ||
                  itemDetail?.detection_result.status === "Detectada" ? (
                    <>
                      <div className={cx("detail-types-header")}>
                        <span>Tipo de Infracción</span>
                        <button
                          className={cx("edit-btn")}
                          onClick={() => handleEditType(itemDetail)}
                        >
                          <FaPen className={cx("edit-icon")} />
                        </button>
                      </div>

                      {displayViolationType(
                        itemDetail?.detection_result.violation_types
                      )}
                    </>
                  ) : (
                    <div className={cx("detail-code-header")}>
                      <span>Tipo de Infracción</span>
                    </div>
                  )}
                </div>
              </div>
              <div className={cx("detail-date")}>
                <div className={cx("review")}>
                  <span>Legislación Mextina</span>
                  <div className={cx("review-input")}>
                    <CustomSelectViolation
                      options={violationType}
                      selected={itemDetail?.detection_result.mex_status}
                      onChange={(violation) =>
                        handleChangeMexViolation(itemDetail, violation)
                      }
                    />
                  </div>
                </div>
                <div className={cx("detail-code")}>
                  {itemDetail?.detection_result.mex_status === "VIOLATION" ||
                  itemDetail?.detection_result.mex_status === "Detectada" ? (
                    <>
                      <div className={cx("detail-code-header")}>
                        <span>Artículos</span>
                        <button
                          className={cx("edit-btn")}
                          onClick={() => handleEditMex(itemDetail)}
                        >
                          <FaPen className={cx("edit-icon")} />
                        </button>
                      </div>

                      {itemDetail?.detection_result.mex_violation_code.map(
                        (value, index) => (
                          <div className={cx("updata-form")} key={index}>
                            {value.name}
                          </div>
                        )
                      )}
                    </>
                  ) : (
                    <div className={cx("detail-code-header")}>
                      <span>Legislación Internacional</span>
                    </div>
                  )}
                </div>
                <div className={cx("detail-types")}>
                  {itemDetail?.detection_result.mex_status === "VIOLATION" ||
                  itemDetail?.detection_result.mex_status === "Detectada" ? (
                    <>
                      <div className={cx("detail-types-header")}>
                        <span>Tipo de Infracción</span>
                        <button
                          className={cx("edit-btn")}
                          onClick={() => handleEditMexType(itemDetail)}
                        >
                          <FaPen className={cx("edit-icon")} />
                        </button>
                      </div>

                      {displayViolationType(
                        itemDetail?.detection_result.mex_violation_types
                      )}
                    </>
                  ) : (
                    <div className={cx("detail-code-header")}>
                      <span>Tipo de Infracción</span>
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : (
            <>
              <div className={cx("detail-date")}>
                <div className={cx("review")}>
                  <span>Legislación Internacional</span>
                  <div className={cx("review-input")}>
                    <p
                      className={cx(
                        "status-title",
                        itemDetail?.detection_result.status === "NON_VIOLATION"
                          ? "unviolation-color"
                          : "violation-color"
                      )}
                    >
                      {itemDetail?.detection_result.status === "NON_VIOLATION"
                        ? "No Detectada"
                        : "Detectada"}
                    </p>
                  </div>
                </div>
                <div className={cx("detail-code")}>
                  <div className={cx("detail-code-header")}>
                    <span>Artículos</span>
                  </div>

                  {itemDetail?.detection_result.violation_code.map(
                    (value, index) => (
                      <div className={cx("updata-form")} key={index}>
                        {value.name}
                      </div>
                    )
                  )}
                </div>
                <div className={cx("detail-types")}>
                  <div className={cx("detail-types-header")}>
                    <span>Tipo de Infracción</span>
                  </div>

                  {displayViolationType(
                    itemDetail?.detection_result.violation_types
                  )}
                </div>
              </div>
              <div className={cx("detail-date")}>
                <div className={cx("review")}>
                  <span>Legislación Mexicana</span>
                  <div className={cx("review-input")}>
                    <p
                      className={cx(
                        "status-title",
                        itemDetail?.detection_result.mex_status ===
                          "NON_VIOLATION"
                          ? "unviolation-color"
                          : "violation-color"
                      )}
                    >
                      {itemDetail?.detection_result.mex_status ===
                      "NON_VIOLATION"
                        ? "No Detectada"
                        : "Detectada"}
                    </p>
                  </div>
                </div>
                <div className={cx("detail-code")}>
                  <div className={cx("detail-code-header")}>
                    <span>Artículos</span>
                  </div>

                  {itemDetail?.detection_result.mex_violation_code.map(
                    (value, index) => (
                      <div className={cx("updata-form")} key={index}>
                        {value.name}
                      </div>
                    )
                  )}
                </div>
                <div className={cx("detail-types")}>
                  <div className={cx("detail-types-header")}>
                    <span>Tipo de Infracción</span>
                  </div>

                  {displayViolationType(
                    itemDetail?.detection_result.mex_violation_types
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
      <div className={cx("fixed-bottom")}>
        <button
          className={cx("bottom-btn", isCopy ? "show-alert" : "hidden-alert")}
          onClick={() => navigate(-1)}
        >
          Atrás
        </button>
        <div
          className={cx(
            "alert",
            isCopy ? "show-alert" : "hidden-alert",
            isSuccess ? "success" : "error"
          )}
          onClick={() => setIsCopy(false)}
        >
          {isSuccess ? (
            <>
              <span className={cx("alert-text")}>Copiado</span>
              <IoIosCheckmarkCircleOutline className={cx("alert-icon")} />
            </>
          ) : (
            <>
              <span className={cx("alert-text")}>Enlace no funciona</span>
              <MdErrorOutline className={cx("alert-icon")} />
            </>
          )}
        </div>
      </div>

      {statusDetail === "Verified" ? (
        <>
          <EditCodeInterModal
            showEdit={showEdit}
            onHideEdit={() => setShowEdit(false)}
            dataEdit={dataEdit}
            isLoading={isLoadingViolationCodeInter}
            setData={setDataVerified}
          />

          <EditTypeInterModal
            showEdit={showEditType}
            onHideEdit={() => setShowEditType(false)}
            dataEdit={dataEdit}
            isLoading={isLoadingViolationTypeInter}
            setData={setDataVerified}
          />

          <EditCodeMexModal
            showEdit={showEditMex}
            onHideEdit={() => setShowEditMex(false)}
            dataEdit={dataEdit}
            isLoading={isLoadingViolationCodeMex}
            setData={setDataVerified}
          />

          <EditTypeMexModal
            showEdit={showEditMexType}
            onHideEdit={() => setShowEditMexType(false)}
            dataEdit={dataEdit}
            isLoading={isLoadingViolationTypeMex}
            setData={setDataVerified}
          />

          <ConfirmStatusModal
            show={showStatus}
            onHide={() => setShowStatus(false)}
            data={statusData}
            status={status}
            setStatus={setStatus}
            isLoading={isLoadingUpdateStatus}
            setData={setDataVerified}
          />

          <ConfirmViolationModal
            show={showConfirmViolation}
            onHide={() => setShowConfirmViolation(false)}
            dataConfirm={violationData}
            violation={violation}
            isLoading={isLoadingViolation}
            setViolation={setViolation}
            setData={setDataVerified}
          />

          <ConfirmViolationMexModal
            show={showConfirmViolationMex}
            onHide={() => setShowConfirmViolationMex(false)}
            dataConfirm={violationMexData}
            violation={violationMex}
            isLoading={isLoadingViolationMex}
            setViolation={setViolationMex}
            setData={setDataVerified}
          />
        </>
      ) : (
        <>
          <EditCodeInterDetectModal
            showEdit={showEdit}
            onHideEdit={() => setShowEdit(false)}
            data={dataEdit}
            isLoading={isLoadingViolationCodeInterDetect}
            setAllData={setDataDetect}
          />

          <EditTypeInterDetectModal
            showEdit={showEditType}
            onHideEdit={() => setShowEditType(false)}
            data={dataEdit}
            isLoading={isLoadingViolationTypeInterDetect}
            setAllData={setDataDetect}
          />

          <EditCodeMexDetectModal
            showEdit={showEditMex}
            onHideEdit={() => setShowEditMex(false)}
            data={dataEdit}
            isLoading={isLoadingViolationCodeMexDetect}
            setAllData={setDataDetect}
          />

          <EditTypeMexDetectModal
            showEdit={showEditMexType}
            onHideEdit={() => setShowEditMexType(false)}
            data={dataEdit}
            isLoading={isLoadingViolationTypeMexDetect}
            setAllData={setDataDetect}
          />

          <ConfirmStatusDetectModal
            show={showStatus}
            onHide={() => setShowStatus(false)}
            data={statusData}
            status={status}
            setStatus={setStatus}
            isLoading={isLoadingUpdateStatusDetect}
            setAllData={setDataDetect}
          />

          <ConfirmViolationDetectModal
            show={showConfirmViolation}
            onHide={() => setShowConfirmViolation(false)}
            data={violationData}
            violation={violation}
            setViolation={setViolation}
            isLoading={isLoadingViolationDetect}
            setAllData={setDataDetect}
          />

          <ConfirmViolationDetectMexModal
            show={showConfirmViolationMex}
            onHide={() => setShowConfirmViolationMex(false)}
            data={violationMexData}
            violation={violationMex}
            setViolation={setViolationMex}
            isLoading={isLoadingViolationMexDetect}
            setAllData={setDataDetect}
          />
        </>
      )}
    </>
  );
};

export default Detail;
