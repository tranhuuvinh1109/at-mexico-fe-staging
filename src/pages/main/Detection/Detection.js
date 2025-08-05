import React, { useEffect, useRef, useState } from "react";
import classNames from "classnames/bind";
import Styles from "./Detection.module.scss";
import Image from "../../../components/Image/Image";
import images from "../../../assets/images/images";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllData,
  updateStatusDetect,
  updateViolationMexDetect,
  updateViolationCodeMexDetect,
  updateViolationCodeInterDetect,
  updateViolationDetect,
  updateViolationTypeMexDetect,
  updateViolationTypeInterDetect,
} from "../../../redux/slices/app";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { AiOutlineSearch } from "react-icons/ai";
import { IoMdLink } from "react-icons/io";
import { IoClose } from "react-icons/io5";
import { IoArrowBackOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
import { HiOutlineSquares2X2 } from "react-icons/hi2";
import { HiOutlineViewList } from "react-icons/hi";
import Paginate from "../../../components/Paginate/Paginate";
import { CircularProgress } from "@mui/material";
import { FaPen } from "react-icons/fa";
import { FaImage } from "react-icons/fa6";
import CustomSelectChange from "../../../components/CustomSelectChange/CustomSelectChange";
import CustomSelectViolation from "../../../components/CustomSelectViolation/CustomSelectViolation";
import { ImLink } from "react-icons/im";
import exportToExcel from "../../../components/CustomDownload/CustomDownload";
import { MdCalendarMonth } from "react-icons/md";
import CustomSelect from "../../../components/CustomSelectDetection/CustomSelect";
import { FaArrowCircleRight } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const cx = classNames.bind(Styles);

const coverTimestampToDate = (timestamp) => {
  const date = new Date(timestamp * 1000);
  return date.toISOString().split("T")[0];
};

const displayViolationType = (data) => {
  const uniqueViolationCodes = [
    ...new Map(data.map((item) => [item.name, item])).values(),
  ];
  return (
    <>
      {uniqueViolationCodes.map((value, index) => (
        <div
          className={cx("updata-form")}
          key={index}
        // style={{ color: value.color }}
        >
          {value.name.replace(/\*/g, "")}
        </div>
      ))}
    </>
  );
};

const displayViolationTypePopup = (data) => {
  const uniqueViolationCodes = [
    ...new Map(data.map((item) => [item.name, item])).values(),
  ];

  return (
    <>
      {uniqueViolationCodes.map((value, index) => (
        <span>{value.name.replace(/\*/g, "")}</span>
      ))}
    </>
  );
};

const CaptionModal = ({ show, onHide, dataCaption }) => {
  const formatData = (data) => {
    return data.split("\n").map((item, index) => (
      <React.Fragment key={index}>
        {item}
        <br />
      </React.Fragment>
    ));
  };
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

  return (
    <div
      className={cx("modal", show ? "show-modal" : "hidden-modal")}
      onClick={onHide}
    >
      <div
        className={cx("modal-container", show ? "slide-in" : "slide-out")}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={cx("modal-header")}>
          <h5 className={cx("modal-title")}>{dataCaption.brand?.name}</h5>
          <button className={cx("close-btn")} onClick={onHide}>
            <IoClose className={cx("close-icon")} />
          </button>
        </div>
        <div className={cx("modal-body")}>
          {dataCaption.caption ? formatData(dataCaption.caption) : ""}
        </div>
      </div>
    </div>
  );
};

const ImageModal = ({ show, onHide, dataImg }) => {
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

  return (
    <div
      className={cx("modal", show ? "show-modal" : "hidden-modal")}
      onClick={onHide}
    >
      <div
        className={cx("modal-container-img", show ? "slide-in" : "slide-out")}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={cx("modal-header")}>
          <h5 className={cx("modal-title")}>{dataImg.brand?.name}</h5>
          <button className={cx("close-btn")} onClick={onHide}>
            <IoClose className={cx("close-icon")} />
          </button>
        </div>
        <div className={cx("modal-body")}>
          <Image
            src={dataImg.image}
            alt={dataImg.brand?.id}
            className={cx("modal-img")}
          />
        </div>
      </div>
    </div>
  );
};

const DetailModal = ({ show, onHide, data }) => {
  const [detail, setDetail] = useState({});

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
    setDetail(data);
  }, [data]);

  return (
    <div
      className={cx("modal", show ? "show-modal" : "hidden-modal")}
      onClick={onHide}
    >
      <div
        className={cx(
          "modal-detail-container",
          show ? "slide-in" : "slide-out"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={cx("modal-detail-container-wrapper")}>
          <div className={cx("modal-left")}>
            <div className={cx("modal-btn")}>
              <button className={cx("back-btn")} onClick={onHide}>
                <IoArrowBackOutline className={cx("back-icon")} />
                Atrás
              </button>
              <Link className={cx("link-btn")} to={detail.link} target="_blank">
                <IoMdLink />
              </Link>
            </div>

            <Image
              src={detail.image ? detail.image : images.noImage}
              className={cx("modal-detail-img")}
            />

            <div className={cx("modal-info")}>
              <span className={cx("modal-info-title")}>
                información detallada
              </span>
              <div className={cx("modal-info-item")}>
                <span className={cx("modal-info-content")}>Compañía:</span>
                <span className={cx("modal-info-detail")}>
                  {detail.company?.name ? detail.company?.name : ""}
                </span>
              </div>
              <div className={cx("modal-info-item")}>
                <span className={cx("modal-info-content")}>Marca:</span>
                <span className={cx("modal-info-detail")}>
                  {detail.brand?.name ? detail.brand?.name : ""}
                </span>
              </div>
              <div className={cx("modal-info-item")}>
                <span className={cx("modal-info-content")}>Fecha Enviado:</span>
                <span className={cx("modal-info-detail")}>
                  {detail.detection_result?.crawl_date
                    ? coverTimestampToDate(detail.detection_result?.crawl_date)
                    : ""}
                </span>
              </div>
              <div className={cx("modal-info-item")}>
                <span className={cx("modal-info-content")}>
                  Fecha de seguimiento:
                </span>
                <span className={cx("modal-info-detail")}>
                  {detail.published_date
                    ? coverTimestampToDate(detail.published_date)
                    : ""}
                </span>
              </div>
            </div>
          </div>

          <div className={cx("modal-right")}>
            <div className={cx("modal-text")}>
              {detail.caption ? detail.caption : "Sin título"}
            </div>

            <div className={cx("modal-detect")}>
              <div className={cx("modal-inter")}>
                <div className={cx("modal-label")}>Código Internacional</div>
                <div className={cx("modal-violation", "display-violation")}>
                  {detail.detection_result?.status === "VIOLATION" ? (
                    <>
                      <span className={cx("violation")}>No cumple</span>
                      <div className={cx("violation-content")}>
                        <div className={cx("violation-code")}>
                          <span className={cx("violation-content-title")}>
                            Código
                          </span>
                          {detail.detection_result?.violation_code.map(
                            (item, index) => (
                              <span key={index}>{item.name}</span>
                            )
                          )}
                        </div>

                        <div className={cx("violation-type")}>
                          <span className={cx("violation-content-title")}>
                            Tipo
                          </span>
                          {displayViolationTypePopup(
                            detail.detection_result?.violation_types
                          )}
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <span className={cx("nonviolation")}>En revisión</span>
                    </>
                  )}
                </div>
              </div>

              <div className={cx("modal-argen")}>
                <div className={cx("modal-label")}>Ley Mexicana</div>
                <div className={cx("modal-violation", "display-violation")}>
                  {detail.detection_result?.mex_status === "VIOLATION" ? (
                    <>
                      <span className={cx("violation")}>No cumple</span>
                      <div className={cx("violation-content")}>
                        <div className={cx("violation-code")}>
                          <span className={cx("violation-content-title")}>
                            Código
                          </span>
                          {detail.detection_result?.mex_violation_code.map(
                            (item, index) => (
                              <span key={index}>{item.name}</span>
                            )
                          )}
                        </div>

                        <div className={cx("violation-type")}>
                          <span className={cx("violation-content-title")}>
                            Tipo
                          </span>
                          {displayViolationTypePopup(
                            detail.detection_result?.mex_violation_types
                          )}
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <span className={cx("nonviolation")}>En revisión</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        {detail?.fb_share_url ? (
          <span className={cx("modal-desc-content")}>
            Es posible que se hayan detectado infracciones en la página web
            vinculada a la publicación en particular capturada por esta
            herramienta. El objetivo de las publicaciones de esta naturaleza es
            atraer a los espectadores para que hagan clic en la publicación y
            sean dirigidos a la página vinculada.
          </span>
        ) : (
          ""
        )}
      </div>
    </div>
  );
};

const EditCodeInterModal = ({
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
              <div key={index} className={cx("violation-modal-code")}>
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

            <div className={cx("footer-modal-btn")}>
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
              <div key={index} className={cx("violation-modal-code")}>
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

            <div className={cx("footer-modal-btn")}>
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
              <div key={index} className={cx("violation-modal-code")}>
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

            <div className={cx("footer-modal-btn")}>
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
              <div key={index} className={cx("violation-modal-code")}>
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

            <div className={cx("footer-modal-btn")}>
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

const ConfirmStatusModal = ({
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

            <div className={cx("footer-modal-btn")}>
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

            <div className={cx("footer-modal-btn")}>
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

const Detection = () => {
  const dispatch = useDispatch();
  const {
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
    dispatch(getAllData());
  }, [statusViolationDetect]);

  useEffect(() => {
    if (data) {
      setAllData(data);
    }
  }, [data]);

  const scrollContainerRef = useRef(null);
  const headersRef = useRef(null);

  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const [allData, setAllData] = useState([]);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(null);
  const [value, setValue] = useState("");
  const [searchValue, setSearchValue] = useState([]);
  const [dataSearchSubmit, setDataSearchSubmit] = useState([]);
  const [isSubmit, setIsSubmit] = useState(false);
  const [modalCaptionShow, setModalCaptionShow] = useState(false);
  const [dataCaption, setDataCaption] = useState({});
  const [modalImgShow, setModalImgShow] = useState(false);
  const [dataImg, setDataImg] = useState({});
  const [showDetail, setShowDetail] = useState(false);
  const [dataDetail, setDataDetail] = useState({});
  const [changeBtn, setChangeBtn] = useState(false);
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
  const [companyChange, setCompanyChange] = useState("");
  const [brandChange, setBrandChange] = useState("");

  useEffect(() => {
    const dataSearch =
      role === "OPERATOR" || role === "SUPERVISOR"
        ? allData
        : allData?.filter((item) => item.status === "Publicar");
    const sortedArr = [...dataSearch].sort((a, b) => {
      if (a.status === "Publicar" && b.status === "Publicar") {
        return 1;
      } else if (a.status !== "Publicar" && b.status === "Publicar") {
        return -1;
      }
      return 0;
    });
    setSearchValue(sortedArr);
  }, [allData]);

  const submitSearch = () => {
    const startTimestamp = startDate ? startDate.getTime() / 1000 : null;
    const endTimestamp = endDate ? endDate.getTime() / 1000 : null;

    const searchData = searchValue.filter((item) => {
      const dateFilter = endDate
        ? item.published_date >= startTimestamp &&
        item.published_date <= endTimestamp
        : "all";

      const valueFilter = item.caption
        .toLowerCase()
        .includes(value.toLowerCase());

      const companyFilter = companyChange
        ? item.company.name === companyChange
        : "all";

      const brandFilter = brandChange ? item.brand.name === brandChange : "all";

      return dateFilter && valueFilter && companyFilter && brandFilter;
    });
    setIsSubmit(true);
    setDataSearchSubmit(searchData);
    setCompanyChange("");
    setBrandChange("");
  };

  const [currentPage, setCurrentPage] = useState(0);
  const [recordsPerPage, setRecordsPerPage] = useState(10);
  const lastIndex = currentPage + recordsPerPage;
  const records = isSubmit
    ? dataSearchSubmit.slice(currentPage, lastIndex)
    : searchValue?.slice(currentPage, lastIndex);

  const npage = Math.ceil(
    isSubmit
      ? dataSearchSubmit.length / recordsPerPage
      : searchValue?.length / recordsPerPage
  );

  const handlePageClick = (e) => {
    const newCurrentPage = isSubmit
      ? (e.selected * recordsPerPage) % dataSearchSubmit.length
      : (e.selected * recordsPerPage) % searchValue.length;
    setCurrentPage(newCurrentPage);
  };

  const handleChange = (e) => {
    setRecordsPerPage(e.target.value);
  };

  const onChangeDate = (dates) => {
    const [start, end] = dates;
    setStartDate(start);
    setEndDate(end);
  };

  const handleClickCaption = (data) => {
    setModalCaptionShow(true);
    setDataCaption(data);
  };

  const handleClickImg = (data) => {
    setModalImgShow(true);
    setDataImg(data);
  };

  const handleClickDetail = (data) => {
    setShowDetail(true);
    setDataDetail(data);
  };

  const handleMouseDown = (e) => {
    const scrollContainer = scrollContainerRef.current;
    setIsDragging(true);
    setStartX(e.pageX - scrollContainer.offsetLeft);
    setScrollLeft(scrollContainer.scrollLeft);
  };

  const handleMouseLeaveOrUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const scrollContainer = scrollContainerRef.current;
    const x = e.pageX - scrollContainer.offsetLeft;
    const walk = (x - startX) * 1;
    scrollContainer.scrollLeft = scrollLeft - walk;
    headersRef.current.scrollLeft = scrollContainer.scrollLeft;
  };

  const handleScroll = () => {
    headersRef.current.scrollLeft = scrollContainerRef.current.scrollLeft;
  };

  useEffect(() => {
    if (changeBtn === false) {
      const scrollContainer = scrollContainerRef.current;
      scrollContainer.addEventListener("scroll", handleScroll);
      return () => {
        scrollContainer.removeEventListener("scroll", handleScroll);
      };
    }
  }, []);

  const handleSwipe = () => {
    if (scrollContainerRef.current) {
      const nextElement = scrollContainerRef.current.nextElementSibling;
      const container = scrollContainerRef.current;
      container.scrollBy({
        left: 300,
        behavior: 'smooth',
      });
    }
  };

  const brands = [...new Set(allData?.map((item) => item.brand.name))].filter(
    (item) => item !== undefined
  );

  const companies = [
    ...new Set(allData?.map((item) => item.company.name)),
  ].filter((item) => item !== undefined);

  const selectStatus =
    role === "SUPERVISOR"
      ? ["Pendiente", "Revisada"]
      : ["Publicar", "Pendiente", "Revisada"];

  const violationType = ["Detectada", "No Detectada", "Dudosa"];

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
  const { t } = useTranslation();

  const days = ["Do", "Lu", "Ma", "Mi", "Ju", "Vi", "Sa"];

  const months = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

  const locale = {
    localize: {
      day: n => days[n],
      month: n => months[n],
    },
    formatLong: {
      date: () => 'mm/dd/yyyy'
    }
  }

  return (
    <div className={cx("wrapper")}>
      <div className={cx("header")}>
        <div className={cx("header-left")}>
          <span className={cx("header-title")}>
            Detecta automáticamente infracciones
          </span>
          <span className={cx("header-line")}></span>
          <span className={cx("header-desc")}>
            Detecta y alerta automáticamente sobre infracciones en publicidad
            de sucedáneos de leche materna, biberones y chupones
          </span>
        </div>
        <div className={cx("header-right")}>
          <Image
            src={images.detection}
            alt="Detection"
            className={cx("detection-img")}
          />
        </div>
      </div>
      <div className={cx("filter")}>
        <div className={cx("search")}>
          <input
            value={value}
            type="text"
            className={cx("search-input")}
            placeholder="Ingrese la infomación de búsqueda"
            onChange={(e) => setValue(e.target.value)}
          />
          <AiOutlineSearch className={cx("search-icon")} />
        </div>

        <div className={cx("select-date")}>
          <DatePicker
            locale={locale}
            selected={startDate}
            onChange={onChangeDate}
            startDate={startDate}
            endDate={endDate}
            selectsRange
            monthsShown={2}
            placeholderText={"Por favor seleccione una fecha"}
            value={
              startDate && endDate
                ? `${startDate.toLocaleDateString()} - ${endDate.toLocaleDateString()}`
                : ""
            }
          />
          <MdCalendarMonth className={cx("select-date-icon")} />
        </div>

        <CustomSelect
          options={companies}
          onChange={(option) => setCompanyChange(option)}
          placeHolder="Compañía"
          change={companyChange}
        />

        <CustomSelect
          options={brands}
          onChange={(option) => setBrandChange(option)}
          placeHolder="Marca"
          change={brandChange}
        />

        <button className={cx("submit-search")} onClick={submitSearch}>
          <AiOutlineSearch className={cx("submit-search-icon")} />
        </button>

        <div className={cx("filter-btns-wrapper")}>
          <button
            className={cx("card-btn", changeBtn ? "active" : "")}
            onClick={() => setChangeBtn(true)}
          >
            <HiOutlineSquares2X2 className={cx("card-icon")} />
          </button>
          <button
            className={cx("list-btn", changeBtn === false ? "active" : "")}
            onClick={() => setChangeBtn(false)}
          >
            <HiOutlineViewList className={cx("list-icon")} />
          </button>
        </div>
      </div>

      <button
        className={cx("apply-btn")}
        onClick={() => exportToExcel(searchValue, "detectionData")}
      >
        Descargá tabla
      </button>

      {changeBtn ? (
        <div className={cx("home-violation-container")}>
          {records?.map((item, index) => (
            <div className={cx("home-violation-wrapper")}>
              <div className={cx("home-violation-header")}>
                <span className={cx("home-violation-header-left")}>
                  {item.company.name}
                </span>
                <span
                  className={cx(
                    "home-violation-header-right",
                    item.status === "PENDING" ? "pending" : "public"
                  )}
                >
                  {item.status === "PENDING" ? "Revisando" : "Revisado"}
                </span>
              </div>
              <div className={cx("home-violation-item")} key={index}>
                <Image
                  src={item.image}
                  alt={"violation image"}
                  className={cx("home-violation-img")}
                  onClick={() => handleClickImg(item)}
                />
                <div className={cx("home-violation-desc")}>
                  <span className={cx("home-violation-desc-title")}>
                    {item.company.name}
                  </span>
                  <Link to={item.link} target="_blank">
                    <IoMdLink className={cx("home-violation-desc-icon")} />
                  </Link>
                </div>
                <span
                  className={cx("home-violation-content")}
                  onClick={() => handleClickCaption(item)}
                >
                  {item.caption.slice(0, 90)}...
                </span>
                <div className={cx("home-violation-date")}>
                  <span className={cx("home-violation-date-title")}>
                    Fecha Enviado:
                  </span>
                  <span className={cx("home-violation-date-content")}>
                    {coverTimestampToDate(item.detection_result.crawl_date)}
                  </span>
                </div>
                <div className={cx("home-violation-date")}>
                  <span className={cx("home-violation-date-title")}>
                    Fecha de seguimiento:
                  </span>
                  <span className={cx("home-violation-date-content")}>
                    {coverTimestampToDate(item.published_date)}
                  </span>
                </div>
                <div className={cx("home-violation-detect")}>
                  <div className={cx("home-violation-detect-item")}>
                    <span className={cx("home-violation-detect-title")}>
                      Ley Mexicana
                    </span>
                    <span
                      className={cx(
                        "home-violation-detect-content",
                        item.detection_result.mex_status === "VIOLATION"
                          ? "detect-violation"
                          : "detect-nonviolation"
                      )}
                    >
                      {item.detection_result.mex_status === "VIOLATION"
                        ? "No cumple"
                        : "En revisión"}
                    </span>
                  </div>
                  <div className={cx("home-violation-detect-item")}>
                    <span className={cx("home-violation-detect-title")}>
                      Código Internacional
                    </span>
                    <span
                      className={cx(
                        "home-violation-detect-content",
                        item.detection_result.status === "VIOLATION"
                          ? "detect-violation"
                          : "detect-nonviolation"
                      )}
                    >
                      {item.detection_result.status === "VIOLATION"
                        ? "No cumple"
                        : "En revisión"}
                    </span>
                  </div>
                </div>
                <button
                  className={cx("home-violation-btn")}
                  onClick={() => handleClickDetail(item)}
                >
                  Var Detalle
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          {role === "OPERATOR" || role === "SUPERVISOR" ? (
            <div className={cx("table-container")}>
              <div className={cx("col-left")}>
                <table className={cx("tbdata", "col-table")}>
                  <thead className={cx("col-thead")}>
                    <tr>
                      <th width="5%" className={cx("left-table-title")}>
                        N°
                      </th>
                      <th width="10%" className={cx("left-table-title")}>
                        Revisión
                      </th>
                      <th width="10%" className={cx("left-table-title")}>
                        Compañía
                      </th>
                      <th width="10%" className={cx("left-table-title")}>
                        Marca
                      </th>
                      <th width="20%" className={cx("left-table-title")}>
                        Contenido
                      </th>
                      <th width="15%" className={cx("left-table-title")}>
                        Imagen
                      </th>
                    </tr>
                  </thead>

                  <tbody className={cx("tbdata")}>
                    {records?.map((item, index) => (
                      <tr className={cx("tr-boder")} key={index}>
                        <td className={cx("number")}>
                          {currentPage + index + 1}
                        </td>
                        <td>
                          {role === "SUPERVISOR" ? (
                            item.status === "Publicar" ? (
                              <div className={cx("status")}>{item.status}</div>
                            ) : (
                              <CustomSelectChange
                                options={selectStatus}
                                selected={item.status}
                                onChange={(status) =>
                                  handleChangeStatus(item, status)
                                }
                              />
                            )
                          ) : (
                            <CustomSelectChange
                              options={selectStatus}
                              selected={item.status}
                              onChange={(status) =>
                                handleChangeStatus(item, status)
                              }
                            />
                          )}
                        </td>
                        <td className={cx("td-item")}>{item.company.name}</td>
                        <td className={cx("td-item")}>{item.brand.name}</td>
                        <td className={cx("content-tb")}>
                          <p
                            className={cx("updata-form")}
                            onClick={() => handleClickCaption(item)}
                          >
                            {item.caption.slice(0, 60) + "..."}
                          </p>
                        </td>
                        <td className={cx("image-wrapper")}>
                          <Image
                            src={item.image}
                            alt="content-img"
                            className={cx("td-img", "content-img")}
                            onClick={() => handleClickImg(item)}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

              </div>

              <div className={cx("col-right")}>
                <div className={cx("headers")}>
                  <div
                    className={cx(
                      "scroller",
                      "syncscroll ",
                      "scroll_same_time"
                    )}
                    ref={headersRef}
                  >
                    <div className={cx("track")}>
                      <div className={cx("heading")}>
                        <p>Fecha</p>
                      </div>
                    </div>

                    <div className={cx("track", "track-link")}>
                      <div className={cx("heading")}>
                        <p>Link</p>
                      </div>
                    </div>

                    <div className={cx("track")}>
                      <div className={cx("heading")}>
                        <p>Achivo</p>
                      </div>
                    </div>

                    <div className={cx("track", "track-three")}>
                      <div className={cx("heading-three")}>
                        <p>Código Internacional</p>
                      </div>
                      <div className={cx("heading-three-title")}>
                        <div className={cx("th-title-right-three")}>
                          <p>Estado</p>
                        </div>

                        <div className={cx("th-title-right")}>
                          <p>Artículos</p>
                        </div>

                        <div className={cx("th-title-right--three")}>
                          <p>Tipo de Infracción</p>
                        </div>
                      </div>
                    </div>

                    <div className={cx("track", "track-three")}>
                      <div className={cx("heading-three")}>
                        <p>Ley Mexicana</p>
                      </div>
                      <div className={cx("heading-three-title")}>
                        <div className={cx("th-title-right-three")}>
                          <p>Estado</p>
                        </div>

                        <div className={cx("th-title-right")}>
                          <p>Artículos</p>
                        </div>

                        <div className={cx("th-title-right--three")}>
                          <p>Tipo de Infracción</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  ref={scrollContainerRef}
                  onMouseDown={handleMouseDown}
                  onMouseLeave={handleMouseLeaveOrUp}
                  onMouseUp={handleMouseLeaveOrUp}
                  onMouseMove={handleMouseMove}
                  className={cx("tracks", "syncscroll", "container-scroll", {
                    grabbing: isDragging,
                  })}
                >
                  {records?.map((item, index) => (
                    <div className={cx("scroll-table")} key={index}>
                      <div className={cx("track")}>
                        <div className={cx("entry")}>
                          <p className={cx("date")}>
                            {coverTimestampToDate(item.published_date)}
                          </p>
                        </div>
                      </div>

                      <div className={cx("track", "track-link")}>
                        <div className={cx("entry")}>
                          <Link
                            to={item.link}
                            className={cx("link-item")}
                            target="_blank"
                          >
                            <ImLink className={cx("link-icon")} />
                          </Link>
                        </div>
                      </div>

                      <div className={cx("track")}>
                        <div className={cx("entry")}>
                          {item.cap_screen ? (
                            <Link
                              to={item.cap_screen}
                              className={cx("link-item")}
                              target="_blank"
                            >
                              <ImLink className={cx("link-icon")} />
                            </Link>
                          ) : (
                            <span className={cx("link-desc")}>
                              La imagen no se muestra
                            </span>
                          )}
                        </div>
                      </div>

                      <div className={cx("track-three")}>
                        <div className={cx("entry-three")}>
                          <div className={cx("entry-title")}>
                            {role === "SUPERVISOR" ? (
                              item.status === "Publicar" ? (
                                <div
                                  className={cx(
                                    "violation-status",
                                    item.detection_result.status ===
                                      "Detectada" ||
                                      item.detection_result.status ===
                                      "VIOLATION"
                                      ? "violation-color"
                                      : "unviolation-color"
                                  )}
                                >
                                  {item.detection_result.status ===
                                    "Detectada" ||
                                    item.detection_result.status === "VIOLATION"
                                    ? "Detectada"
                                    : "Non Detectada"}
                                </div>
                              ) : (
                                <CustomSelectViolation
                                  options={violationType}
                                  selected={item.detection_result.status}
                                  onChange={(violation) =>
                                    handleChangeViolation(item, violation)
                                  }
                                />
                              )
                            ) : (
                              <CustomSelectViolation
                                options={violationType}
                                selected={item.detection_result.status}
                                onChange={(violation) =>
                                  handleChangeViolation(item, violation)
                                }
                              />
                            )}
                          </div>

                          <div className={cx("style-code--article")}>
                            {item.detection_result.status === "VIOLATION" ||
                              item.detection_result.status === "Detectada" ? (
                              <>
                                {item.detection_result.violation_code.map(
                                  (value, index) => (
                                    <div
                                      className={cx("updata-form")}
                                      key={index}
                                    >
                                      {value.name}
                                    </div>
                                  )
                                )}
                                {role === "SUPERVISOR" ? (
                                  item.status === "Publicar" ? (
                                    ""
                                  ) : (
                                    <button
                                      className={cx("edit-btn")}
                                      onClick={() => handleEdit(item)}
                                    >
                                      <FaPen className={cx("edit-icon")} />
                                    </button>
                                  )
                                ) : (
                                  <button
                                    className={cx("edit-btn")}
                                    onClick={() => handleEdit(item)}
                                  >
                                    <FaPen className={cx("edit-icon")} />
                                  </button>
                                )}
                              </>
                            ) : (
                              ""
                            )}
                          </div>

                          <div
                            className={cx(
                              "entry-title-threee",
                              "entry-title-style",
                              "style-violation-type"
                            )}
                          >
                            {item.detection_result.status === "VIOLATION" ||
                              item.detection_result.status === "Detectada" ? (
                              <>
                                {displayViolationType(
                                  item.detection_result.violation_types
                                )}

                                {role === "SUPERVISOR" ? (
                                  item.status === "Publicar" ? (
                                    ""
                                  ) : (
                                    <button
                                      className={cx("edit-btn")}
                                      onClick={() => handleEditType(item)}
                                    >
                                      <FaPen className={cx("edit-icon")} />
                                    </button>
                                  )
                                ) : (
                                  <button
                                    className={cx("edit-btn")}
                                    onClick={() => handleEditType(item)}
                                  >
                                    <FaPen className={cx("edit-icon")} />
                                  </button>
                                )}
                              </>
                            ) : (
                              ""
                            )}
                          </div>
                        </div>
                      </div>
                      <div className={cx("track-three")}>
                        <div className={cx("entry-three")}>
                          <div className={cx("entry-title")}>
                            {role === "SUPERVISOR" ? (
                              item.status === "Publicar" ? (
                                <div
                                  className={cx(
                                    "violation-status",
                                    item.detection_result.mex_status ===
                                      "Detectada" ||
                                      item.detection_result.mex_status ===
                                      "VIOLATION"
                                      ? "violation-color"
                                      : "unviolation-color"
                                  )}
                                >
                                  {item.detection_result.mex_status ===
                                    "Detectada" ||
                                    item.detection_result.mex_status ===
                                    "VIOLATION"
                                    ? "Detectada"
                                    : "Non Detectada"}
                                </div>
                              ) : (
                                <CustomSelectViolation
                                  options={violationType}
                                  selected={item.detection_result.mex_status}
                                  onChange={(violation) =>
                                    handleChangeMexViolation(item, violation)
                                  }
                                />
                              )
                            ) : (
                              <CustomSelectViolation
                                options={violationType}
                                selected={item.detection_result.mex_status}
                                onChange={(violation) =>
                                  handleChangeMexViolation(item, violation)
                                }
                              />
                            )}
                          </div>

                          <div className={cx("style-code--article")}>
                            {item.detection_result.mex_status === "VIOLATION" ||
                              item.detection_result.mex_status === "Detectada" ? (
                              <>
                                {item.detection_result.mex_violation_code.map(
                                  (value, index) => (
                                    <div
                                      className={cx("updata-form")}
                                      key={index}
                                    >
                                      {value.name}
                                    </div>
                                  )
                                )}

                                {role === "SUPERVISOR" ? (
                                  item.status === "Publicar" ? (
                                    ""
                                  ) : (
                                    <button
                                      className={cx("edit-btn")}
                                      onClick={() => handleEditMex(item)}
                                    >
                                      <FaPen className={cx("edit-icon")} />
                                    </button>
                                  )
                                ) : (
                                  <button
                                    className={cx("edit-btn")}
                                    onClick={() => handleEditMex(item)}
                                  >
                                    <FaPen className={cx("edit-icon")} />
                                  </button>
                                )}
                              </>
                            ) : (
                              ""
                            )}
                          </div>

                          <div
                            className={cx(
                              "entry-title-threee",
                              "entry-title-style",
                              "style-violation-type"
                            )}
                          >
                            {item.detection_result.mex_status === "VIOLATION" ||
                              item.detection_result.mex_status === "Detectada" ? (
                              <>
                                {displayViolationType(
                                  item.detection_result.mex_violation_types
                                )}
                                {role === "SUPERVISOR" ? (
                                  item.status === "Publicar" ? (
                                    ""
                                  ) : (
                                    <button
                                      className={cx("edit-btn")}
                                      onClick={() => handleEditMexType(item)}
                                    >
                                      <FaPen className={cx("edit-icon")} />
                                    </button>
                                  )
                                ) : (
                                  <button
                                    className={cx("edit-btn")}
                                    onClick={() => handleEditMexType(item)}
                                  >
                                    <FaPen className={cx("edit-icon")} />
                                  </button>
                                )}
                              </>
                            ) : (
                              ""
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className={cx("notify-swipe")} onClick={handleSwipe}>
                  <span className={cx("notify-swipe-title")}>Deslizar</span>
                  <FaArrowCircleRight className={cx("notify-swipe-icon")} />
                </div>
              </div>
            </div>
          ) : (
            <div className={cx("table-container")}>
              <div className={cx("col-left")}>
                <table className={cx("tbdata", "col-table")}>
                  <thead className={cx("col-thead")}>
                    <tr>
                      <th width="5%" className={cx("left-table-title")}>
                        N°
                      </th>

                      <th width="10%" className={cx("left-table-title")}>
                        Compañía
                      </th>
                      <th width="20%" className={cx("left-table-title")}>
                        Marca
                      </th>
                      <th width="20%" className={cx("left-table-title")}>
                        Contenido
                      </th>
                      <th width="15%" className={cx("left-table-title")}>
                        Imagen
                      </th>
                    </tr>
                  </thead>

                  <tbody className={cx("tbdata")}>
                    {records?.map((item, index) => (
                      <tr className={cx("tr-boder")} key={index}>
                        <td className={cx("number")}>
                          {currentPage + index + 1}
                        </td>
                        <td className={cx("td-item")}>{item.company.name}</td>
                        <td className={cx("td-item")}>{item.brand.name}</td>
                        <td className={cx("content-tb")}>
                          <p
                            className={cx("updata-form")}
                            onClick={() => handleClickCaption(item)}
                          >
                            {item.caption.slice(0, 60) + "..."}
                          </p>
                        </td>
                        <td className={cx("image-wrapper")}>
                          <Image
                            src={item.image}
                            alt="content-img"
                            className={cx("td-img", "content-img")}
                            onClick={() => handleClickImg(item)}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className={cx("col-right")}>
                <div className={cx("headers")}>
                  <div
                    className={cx(
                      "scroller",
                      "syncscroll ",
                      "scroll_same_time"
                    )}
                    ref={headersRef}
                  >
                    <div className={cx("track")}>
                      <div className={cx("heading")}>
                        <p>Fecha</p>
                      </div>
                    </div>

                    <div className={cx("track", "track-link")}>
                      <div className={cx("heading")}>
                        <p>Link</p>
                      </div>
                    </div>

                    <div className={cx("track", "track-three")}>
                      <div className={cx("heading-three")}>
                        <p>Código Internacional</p>
                      </div>
                      <div className={cx("heading-three-title")}>
                        <div className={cx("th-title-right-three")}>
                          <p>Estado</p>
                        </div>

                        <div className={cx("th-title-right")}>
                          <p>Artículos</p>
                        </div>

                        <div className={cx("th-title-right--three")}>
                          <p>Tipo de Infracción</p>
                        </div>
                      </div>
                    </div>

                    <div className={cx("track", "track-three")}>
                      <div className={cx("heading-three")}>
                        <p>Ley Mexicana</p>
                      </div>
                      <div className={cx("heading-three-title")}>
                        <div className={cx("th-title-right-three")}>
                          <p>Estado</p>
                        </div>

                        <div className={cx("th-title-right-three")}>
                          <p>Artículos</p>
                        </div>

                        <div className={cx("th-title-right")}>
                          <p>Tipo de Infracción</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  ref={scrollContainerRef}
                  onMouseDown={handleMouseDown}
                  onMouseLeave={handleMouseLeaveOrUp}
                  onMouseUp={handleMouseLeaveOrUp}
                  onMouseMove={handleMouseMove}
                  className={cx("tracks", "syncscroll", "container-scroll", {
                    grabbing: isDragging,
                  })}
                >
                  {records?.map((item, index) => (
                    <div className={cx("scroll-table")} key={index}>
                      <div className={cx("track")}>
                        <div className={cx("entry")}>
                          <p className={cx("date")}>
                            {coverTimestampToDate(item.published_date)}
                          </p>
                        </div>
                      </div>

                      <div className={cx("track", "track-link")}>
                        <div className={cx("entry")}>
                          <Link
                            to={item.link}
                            className={cx("link-item")}
                            target="_blank"
                          >
                            <ImLink className={cx("link-icon")} />
                          </Link>
                        </div>
                      </div>

                      <div className={cx("track-three")}>
                        <div className={cx("entry-three")}>
                          <div className={cx("entry-title")}>
                            <p
                              className={cx(
                                "status-title",
                                item.detection_result.status === "NON_VIOLATION"
                                  ? "unviolation-color"
                                  : "violation-color"
                              )}
                            >
                              {item.detection_result.status === "Detectada" ||
                                item.detection_result.status === "VIOLATION"
                                ? "Detectada"
                                : "Non Detectada"}
                            </p>
                          </div>

                          <div className={cx("style-code--article")}>
                            {item.detection_result.violation_code.map(
                              (value, index) => (
                                <div className={cx("updata-form")} key={index}>
                                  {value.name}
                                </div>
                              )
                            )}
                          </div>

                          <div
                            className={cx(
                              "entry-title-threee",
                              "entry-title-style",
                              "style-violation-type"
                            )}
                          >
                            {displayViolationType(
                              item.detection_result.violation_types
                            )}
                          </div>
                        </div>
                      </div>
                      <div className={cx("track-three")}>
                        <div className={cx("entry-three")}>
                          <div className={cx("entry-title")}>
                            <p
                              className={cx(
                                "status-title",
                                item.detection_result.mex_status ===
                                  "NON_VIOLATION"
                                  ? "unviolation-color"
                                  : "violation-color"
                              )}
                            >
                              {item.detection_result.mex_status ===
                                "Detectada" ||
                                item.detection_result.mex_status === "VIOLATION"
                                ? "Detectada"
                                : "Non Detectada"}
                            </p>
                          </div>

                          <div className={cx("style-code--article")}>
                            {item.detection_result.mex_violation_code.map(
                              (value, index) => (
                                <div className={cx("updata-form")} key={index}>
                                  {value.name}
                                </div>
                              )
                            )}
                          </div>

                          <div
                            className={cx(
                              "entry-title-threee",
                              "entry-title-style",
                              "style-violation-type"
                            )}
                          >
                            {displayViolationType(
                              item.detection_result.mex_violation_types
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className={cx("notify-swipe")} onClick={handleSwipe}>
                  <span className={cx("notify-swipe-title")}>Deslizar</span>
                  <FaArrowCircleRight className={cx("notify-swipe-icon")} />
                </div>
              </div>
            </div>
          )}
        </>
      )}

      <div className={cx("footer")}>
        <div className={cx("display")}>
          <span className={cx("select-title")}>mostrando </span>
          <div className={cx("custom-select")}>
            <select className={cx("select-input")} onChange={handleChange}>
              <option defaultValue={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
          </div>
        </div>

        <Paginate npage={npage} handlePageClick={handlePageClick} />
      </div>

      <CaptionModal
        show={modalCaptionShow}
        onHide={() => setModalCaptionShow(false)}
        dataCaption={dataCaption}
      />

      <ImageModal
        show={modalImgShow}
        onHide={() => setModalImgShow(false)}
        dataImg={dataImg}
      />

      <DetailModal
        show={showDetail}
        onHide={() => setShowDetail(false)}
        data={dataDetail}
      />

      <EditCodeInterModal
        showEdit={showEdit}
        onHideEdit={() => setShowEdit(false)}
        data={dataEdit}
        isLoading={isLoadingViolationCodeInterDetect}
        setAllData={setAllData}
      />

      <EditTypeInterModal
        showEdit={showEditType}
        onHideEdit={() => setShowEditType(false)}
        data={dataEdit}
        isLoading={isLoadingViolationTypeInterDetect}
        setAllData={setAllData}
      />

      <EditCodeMexModal
        showEdit={showEditMex}
        onHideEdit={() => setShowEditMex(false)}
        data={dataEdit}
        isLoading={isLoadingViolationCodeMexDetect}
        setAllData={setAllData}
      />

      <EditTypeMexModal
        showEdit={showEditMexType}
        onHideEdit={() => setShowEditMexType(false)}
        data={dataEdit}
        isLoading={isLoadingViolationTypeMexDetect}
        setAllData={setAllData}
      />

      <ConfirmStatusModal
        show={showStatus}
        onHide={() => setShowStatus(false)}
        data={statusData}
        status={status}
        setStatus={setStatus}
        isLoading={isLoadingUpdateStatusDetect}
        setAllData={setAllData}
      />

      <ConfirmViolationModal
        show={showConfirmViolation}
        onHide={() => setShowConfirmViolation(false)}
        data={violationData}
        violation={violation}
        setViolation={setViolation}
        isLoading={isLoadingViolationDetect}
        setAllData={setAllData}
      />

      <ConfirmViolationMexModal
        show={showConfirmViolationMex}
        onHide={() => setShowConfirmViolationMex(false)}
        data={violationMexData}
        violation={violationMex}
        setViolation={setViolationMex}
        isLoading={isLoadingViolationMexDetect}
        setAllData={setAllData}
      />
    </div>
  );
};

export default Detection;
