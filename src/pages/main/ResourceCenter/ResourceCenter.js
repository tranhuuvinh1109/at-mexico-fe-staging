import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import classNames from "classnames/bind";
import Styles from "./ResourceCenter.module.scss";
import Image from "../../../components/Image/Image";
import images from "../../../assets/images/images";
import { Link } from "react-router-dom";

import { IoMdDownload, IoMdAddCircleOutline } from "react-icons/io";
import { FiArrowUpRight } from "react-icons/fi";
import { IoClose } from "react-icons/io5";
import { CircularProgress } from "@mui/material";
import { MdOutlineFileUpload } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { getDataResource, updateResource } from "../../../redux/slices/app";
import CustomSliderPDFReport from "../../../components/CustomSliderPDFReport/CustomSliderPDFReport";
import CustomSliderImgReport from "../../../components/CustomSliderImgReport/CustomSliderImgReport";

const cx = classNames.bind(Styles);

const AddModal = ({ show, onHide, isLoading, type, setData }) => {
  const dispatch = useDispatch();

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [link, setLink] = useState("");
  const [fileUpload, setFileUpload] = useState(null);
  const [imageUpload, setImageUpload] = useState(null);

  const fileInputRef = useRef(null);
  const handleClickUpload = () => {
    fileInputRef.current.click();
  };

  const imageInputRef = useRef(null);
  const handleClickUploadImage = () => {
    imageInputRef.current.click();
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

  useEffect(() => {
    if (!isLoading) {
      onHide();
      setTitle("");
      setDesc("");
      setLink("");
      setFileUpload(null);
      setImageUpload(null);
    }
  }, [isLoading]);

  const handleSubmit = async () => {
    const formData = {};
    formData.title = title;
    formData.desc = desc;
    formData.link = link;
    formData.type = type;
    formData.file = fileUpload;
    formData.image = imageUpload;
    try {
      dispatch(updateResource(formData));
      setData((prevData) => [
        ...prevData,
        {
          title: title,
          link: link,
          url: fileUpload?.name,
          image: imageUpload?.name,
        },
      ]);
      setTitle("");
      setDesc("");
      setLink("");
      setFileUpload(null);
      setImageUpload(null);
    } catch (err) {
      console.error("Error in update: ", err);
    }
  };

  return (
    <div
      className={cx("modal", show ? "show-modal" : "hidden-modal")}
      onClick={onHide}
    >
      <div
        className={cx("modal-container", show ? "slide-in" : "slide-out")}
        onClick={(e) => e.stopPropagation()}
      >
        <span className={cx("modal-title")}>
          {type === "resource marketing"
            ? "Recursos sobre Marketing de Sucedáneos"
            : type === "videos"
              ? "Artículo de la Serie de Lancet 2023. Artículo 2"
              : type}
        </span>
        <button className={cx("close-btn")} onClick={onHide}>
          <IoClose className={cx("close-icon")} />
        </button>
        {isLoading ? (
          <div className={cx("loading")}>
            <CircularProgress />
          </div>
        ) : (
          <>
            <div className={cx("modal-item")}>
              <span className={cx("modal-item-title")}>Título</span>
              <input
                type="text"
                placeholder="Título"
                className={cx("item-input")}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            {type === "resource marketing" ||
              type === "videos" ||
              type === "artículo 2" ||
              type === "Otros recursos" ? (
              <>
                <div className={cx("modal-item")}>
                  <span className={cx("modal-item-title")}>Descripción</span>
                  <input
                    type="text"
                    placeholder="Descripción"
                    className={cx("item-input")}
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                  />
                </div>
                <div className={cx("modal-item")}>
                  <span className={cx("modal-item-title")}>Enlace</span>
                  <input
                    type="text"
                    placeholder="Enlace"
                    className={cx("item-input")}
                    value={link}
                    onChange={(e) => setLink(e.target.value)}
                  />
                </div>
              </>
            ) : (
              ""
            )}
            {type === "articulos" ||
              type === "manuales de lactancia" ||
              type === "marco normativo" ||
              type === "policy briefs" ? (
              <div className={cx("modal-item")}>
                <span className={cx("modal-item-title")}>Subir Archivo</span>
                <div className={cx("modal-item-upload")}>
                  {fileUpload ? (
                    <span>{fileUpload.name}</span>
                  ) : (
                    <>
                      <div
                        className={cx("modal-item-upload-wrapper")}
                        onClick={handleClickUpload}
                      >
                        <MdOutlineFileUpload className={cx("upload-icon")} />
                      </div>
                    </>
                  )}
                </div>
                <input
                  type="file"
                  ref={fileInputRef}
                  style={{ display: "none" }}
                  onChange={(e) => setFileUpload(e.target.files[0])}
                />
              </div>
            ) : (
              ""
            )}
            {type === "infografias" ? (
              <div className={cx("modal-item")}>
                <span className={cx("modal-item-title")}>Subir Imagen</span>
                <div className={cx("modal-item-upload")}>
                  {imageUpload ? (
                    <span>{imageUpload.name}</span>
                  ) : (
                    <>
                      <div
                        className={cx("modal-item-upload-wrapper")}
                        onClick={handleClickUploadImage}
                      >
                        <MdOutlineFileUpload className={cx("upload-icon")} />
                      </div>
                    </>
                  )}
                </div>
                <input
                  type="file"
                  ref={imageInputRef}
                  style={{ display: "none" }}
                  onChange={(e) => setImageUpload(e.target.files[0])}
                />
              </div>
            ) : (
              ""
            )}
            <div className={cx("footer-modal-btn")}>
              <button className={cx("cancel-btn")} onClick={onHide}>
                Cancelar
              </button>
              <button className={cx("submit-btn")} onClick={handleSubmit}>
                Guardar cambios
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const ResourceCenter = () => {

  const dispatch = useDispatch();
  const { dataResource, statusUpdateResource, isLoadingUpdateResource } =
    useSelector((state) => state.app);
  const { role } = useSelector((state) => state.auth);

  const [show, setShow] = useState(false);
  const [data, setData] = useState([]);
  const [type, setType] = useState("");

  useEffect(() => {
    dispatch(getDataResource());
  }, [statusUpdateResource]);

  useEffect(() => {
    if (dataResource) {
      setData(dataResource);
    }
  }, [dataResource]);

  const handleDownload = async (name) => {
    const url = `https://vivid.corporateaccountabilitytool.org/api/static/upload_mexico_pdf/${name}`;
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const blob = await response.blob();
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      link.download = name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Error downloading file:", error);
    }
  };

  const handleDownloadImage = async (name) => {
    const url = `https://vivid.corporateaccountabilitytool.org/api/static/upload_mexico_img/${name}`;
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const blob = await response.blob();
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      link.download = name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Error downloading file:", error);
    }
  };

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const content = [...document.querySelectorAll("span")].map(
        (el) => el.textContent
      );

      console.log("content", content);

      const contentFilter = content.filter(
        (item) => item.trim() !== "" && item.trim().length > 2
      );
      const result = [...new Set(contentFilter)];

      if (result.length > 0) {
        localStorage.setItem("resourceCenterContent", JSON.stringify(result));
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    const timeoutId = setTimeout(() => observer.disconnect(), 10000);
    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, []);

  // useEffect(() => {
  //   window.scrollTo({
  //     top: 200,
  //     behavior: "smooth",
  //   });
  // }, []);

  const { state } = useLocation();
  const highlight = state?.highlight?.toLowerCase();

  useEffect(() => {
    console.log("[HighlightEffect] running", { highlight, dataLength: data.length });

    if (!highlight) {
      console.log("[HighlightEffect] no highlight to apply");
      return;
    }
    if (data.length === 0) {
      console.log("[HighlightEffect] data not loaded yet");
      return;
    }

    const rafId = window.requestAnimationFrame(() => {
      const allEls = Array.from(
        document.querySelectorAll("span")
      );

      const match = allEls.find(el =>
        el.textContent.trim().toLowerCase().includes(highlight)
      );

      if (!match) {
        return;
      }

      match.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    return () => {
      console.log("[HighlightEffect] cleanup (cancelAnimationFrame)");
      window.cancelAnimationFrame(rafId);
    };
  }, [highlight, data]);


  return (
    <div className={cx("wrapper")}>
      <span className={cx("title")}>Centro de recursos</span>
      <span className={cx("line")}></span>
      <span className={cx("desc")}>
        Los recursos expuestos en este apartado no están
        necesariamente avalados por todas las instituciones participantes.
      </span>
      <div className={cx("item-container")}>
        <Image
          src={images.resourceCenter}
          alt="resource center"
          className={cx("resource-center-icon")}
        />
        <div className={cx("item-container-header")}>
          <span className={cx("item-title")}>articulos</span>
          {role === "OPERATOR" ? (
            <button
              className={cx("item-add-btn")}
              onClick={() => {
                setShow(true);
                setType("articulos");
              }}
            >
              <IoMdAddCircleOutline className={cx("icon-add")} />
              cargar
            </button>
          ) : (
            ""
          )}
        </div>
        <div className={cx("item-wrapper")}>
          <CustomSliderPDFReport
            data={data?.filter((item) => item.type === "articulos")}
          />
        </div>
      </div>

      <div className={cx("item-container")}>
        <div className={cx("item-container-header")}>
          <span className={cx("item-title")}>infografias</span>
          {role === "OPERATOR" ? (
            <button
              className={cx("item-add-btn")}
              onClick={() => {
                setShow(true);
                setType("infografias");
              }}
            >
              <IoMdAddCircleOutline className={cx("icon-add")} />
              cargar
            </button>
          ) : (
            ""
          )}
        </div>
        <div className={cx("item-wrapper")}>
          <CustomSliderImgReport
            data={data?.filter((item) => item.type === "infografias")}
          />
        </div>
      </div>

      <div className={cx("item-container")}>
        <div className={cx("item-container-header")}>
          <span className={cx("item-title")}>manuales de lactancia</span>
          {role === "OPERATOR" ? (
            <button
              className={cx("item-add-btn")}
              onClick={() => {
                setShow(true);
                setType("manuales de lactancia");
              }}
            >
              <IoMdAddCircleOutline className={cx("icon-add")} />
              cargar
            </button>
          ) : (
            ""
          )}
        </div>
        <div className={cx("item-wrapper")}>
          <CustomSliderPDFReport
            data={data?.filter((item) => item.type === "manuales de lactancia")}
          />
        </div>
      </div>

      <div className={cx("item-container")}>
        <div className={cx("item-container-header")}>
          <span className={cx("item-title")}>marco normativo</span>
          {role === "OPERATOR" ? (
            <button
              className={cx("item-add-btn")}
              onClick={() => {
                setShow(true);
                setType("marco normativo");
              }}
            >
              <IoMdAddCircleOutline className={cx("icon-add")} />
              cargar
            </button>
          ) : (
            ""
          )}
        </div>
        <div className={cx("item-wrapper")}>
          <CustomSliderPDFReport
            data={data?.filter((item) => item.type === "marco normativo")}
          />
        </div>
      </div>

      <div className={cx("item-container")}>
        <div className={cx("item-container-header")}>
          <span className={cx("item-title")}>policy briefs</span>
          {role === "OPERATOR" ? (
            <button
              className={cx("item-add-btn")}
              onClick={() => {
                setShow(true);
                setType("policy briefs");
              }}
            >
              <IoMdAddCircleOutline className={cx("icon-add")} />
              cargar
            </button>
          ) : (
            ""
          )}
        </div>
        <div className={cx("item-wrapper")}>
          <CustomSliderPDFReport
            data={data?.filter((item) => item.type === "policy briefs")}
          />
        </div>
      </div>

      <div className={cx("item-container")}>
        <div className={cx("item-container-header")}>
          <span className={cx("item-title")}>
            Recursos sobre Marketing de Sucedáneos: El Código, Estrategias de
            Comercialización y su Impacto en la Alimentación Infantil
          </span>
          {role === "OPERATOR" ? (
            <button
              className={cx("item-add-btn")}
              onClick={() => {
                setShow(true);
                setType("resource marketing");
              }}
            >
              <IoMdAddCircleOutline className={cx("icon-add")} />
              cargar
            </button>
          ) : (
            ""
          )}
        </div>
        <div className={cx("item-wrapper")}>
          {data
            ?.filter((item) => item.type === "resource marketing")
            .map((item, index) => (
              <div key={index} className={cx("item")}>
                <div className={cx("item-left")}>
                  <span className={cx("item-name")}>{item.title}</span>
                  <Link
                    to={item.link}
                    target="_blank"
                    className={cx("item-desc-link")}
                  >
                    {item.link}
                  </Link>
                </div>
                <div className={cx("item-right")}>
                  <Link
                    to={item.link}
                    target="_blank"
                    className={cx("item-right-btn-left")}
                  >
                    <button className={cx("item-btn")}>Abrir</button>
                    <button className={cx("item-feature-btn")}>
                      <FiArrowUpRight className={cx("item-icon")} />
                    </button>
                  </Link>
                </div>
              </div>
            ))}
        </div>
      </div>

      <div className={cx("item-container")}>
        <div className={cx("item-container-header")}>
          <span className={cx("item-title")}>
            Videos del lanzamiento del reporte del Multi-country study (2022)
          </span>
          {role === "OPERATOR" ? (
            <button
              className={cx("item-add-btn")}
              onClick={() => {
                setShow(true);
                setType("videos");
              }}
            >
              <IoMdAddCircleOutline className={cx("icon-add")} />
              cargar
            </button>
          ) : (
            ""
          )}
        </div>
        <div className={cx("item-wrapper")}>
          {data
            ?.filter((item) => item.type === "videos")
            .map((item, index) => (
              <div key={index} className={cx("item")}>
                <div className={cx("item-left")}>
                  <span className={cx("item-name")}>{item.title}</span>
                  <span className={cx("item-desc")}>
                    {item.desc}{" "}
                    <Link
                      to={item.link}
                      target="_blank"
                      className={cx("item-desc-link")}
                    >
                      {item.link}
                    </Link>
                  </span>
                </div>
                <div className={cx("item-right")}>
                  <Link
                    to={item.link}
                    target="_blank"
                    className={cx("item-right-btn-left")}
                  >
                    <button className={cx("item-btn")}>Abrir</button>
                    <button className={cx("item-feature-btn")}>
                      <FiArrowUpRight className={cx("item-icon")} />
                    </button>
                  </Link>
                </div>
              </div>
            ))}
        </div>
      </div>

      <div className={cx("item-container")}>
        <div className={cx("item-container-header")}>
          <span className={cx("item-title")}>Otros recursos</span>
          {role === "OPERATOR" ? (
            <button
              className={cx("item-add-btn")}
              onClick={() => {
                setShow(true);
                setType("articulos");
              }}
            >
              <IoMdAddCircleOutline className={cx("icon-add")} />
              cargar
            </button>
          ) : (
            ""
          )}
        </div>
        <div className={cx("item-wrapper")}>
          {data
            ?.filter((item) => item.type === "Otros recursos")
            .map((item, index) => (
              <div key={index} className={cx("item")}>
                <div className={cx("item-left")}>
                  <span className={cx("item-name")}>{item.title}</span>
                  <span className={cx("item-desc")}>
                    {item.desc}{" "}
                    <Link
                      to={item.link}
                      target="_blank"
                      className={cx("item-desc-link")}
                    >
                      {item.link}
                    </Link>
                  </span>
                </div>
                <div className={cx("item-right")}>
                  <Link
                    to={item.link}
                    target="_blank"
                    className={cx("item-right-btn-left")}
                  >
                    <button className={cx("item-btn")}>Abrir</button>
                    <button className={cx("item-feature-btn")}>
                      <FiArrowUpRight className={cx("item-icon")} />
                    </button>
                  </Link>
                </div>
              </div>
            ))}
        </div>
      </div>

      <AddModal
        show={show}
        onHide={() => setShow(false)}
        isLoading={isLoadingUpdateResource}
        type={type}
        setData={setData}
      />
    </div>
  );
};

export default ResourceCenter;
