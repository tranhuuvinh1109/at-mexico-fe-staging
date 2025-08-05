import React, { useEffect, useRef, useState } from "react";
import classNames from "classnames/bind";
import Styles from "./Check.module.scss";
import Image from "../../../components/Image/Image";
import images from "../../../assets/images/images";
import { FiUpload } from "react-icons/fi";
import { Link } from "react-router-dom";
import { IoMdLink } from "react-icons/io";
import { IoArrowBackOutline } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { detectImg, detectUrl } from "../../../redux/slices/app";
import { CircularProgress } from "@mui/material";
import { FaRegPaste } from "react-icons/fa6";
import { getAllData } from "../../../redux/slices/app";
import CustomPaginate from "../../../components/CustomPaginate/CustomPaginate";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { AiOutlineSearch } from "react-icons/ai";
import { IoClose } from "react-icons/io5";
import { useTranslation } from "react-i18next";

const cx = classNames.bind(Styles);

const coverTimestampToDate = (timestamp) => {
  const date = new Date(timestamp * 1000);
  return date.toISOString().split("T")[0];
};

const SubmitModal = ({ show, onHide, data, isLoadingDetect }) => {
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
        {isLoadingDetect ? (
          <div className={cx("loading")}>
            <CircularProgress />
          </div>
        ) : (
          <>
            <div className={cx("modal-left")}>
              <div className={cx("modal-btn")}>
                <button className={cx("back-btn")} onClick={onHide}>
                  <IoArrowBackOutline className={cx("back-icon")} />
                  Atrás
                </button>
                <Link className={cx("link-btn")} to={data?.url} target="_blank">
                  <IoMdLink />
                </Link>
              </div>

              <Image
                src={data?.imgs?.[0] ? data.imgs[0] : images.noImage}
                className={cx("modal-img")}
              />

              <div className={cx("modal-info")}>
                <span className={cx("modal-info-title")}>
                  información detallada
                </span>
                <div className={cx("modal-info-item")}>
                  <span className={cx("modal-info-content")}>Compañía:</span>
                  <span className={cx("modal-info-detail")}>
                    {data?.company ? data?.company.name : ""}
                  </span>
                </div>
                <div className={cx("modal-info-item")}>
                  <span className={cx("modal-info-content")}>Marca:</span>
                  <span className={cx("modal-info-detail")}>
                    {data?.brands?.name ? data?.brands?.name : ""}
                  </span>
                </div>
                <div className={cx("modal-info-item")}>
                  <span className={cx("modal-info-content")}>
                    Fecha Enviado:
                  </span>
                  <span className={cx("modal-info-detail")}>
                    {data?.date_public?.split(" ")[0]}
                  </span>
                </div>
                <div className={cx("modal-info-item")}>
                  <span className={cx("modal-info-content")}>
                    Fecha de seguimiento:
                  </span>
                  <span className={cx("modal-info-detail")}>
                    {data?.date_public?.split(" ")[0]}
                  </span>
                </div>
              </div>
            </div>

            <div className={cx("modal-right")}>
              <div className={cx("modal-text")}>
                {data?.captions ? data?.captions : "Sin título"}
              </div>
              <div className={cx("modal-desc")}>
                {data?.description ? data?.description : "Sin descripción"}
              </div>
              <div className={cx("modal-detect")}>
                <div className={cx("modal-inter")}>
                  <div className={cx("modal-label")}>Código Internacional</div>
                  <div className={cx("modal-violation", "display-violation")}>
                    {data?.global_violations?.length > 0 ? (
                      <>
                        <span className={cx("violation")}>detectada</span>
                        <div className={cx("violation-content")}>
                          <div className={cx("violation-code")}>
                            <span className={cx("violation-content-title")}>
                              Code
                            </span>
                            {data?.global_violations.map((item, index) => (
                              <span key={index}>{item.name}</span>
                            ))}
                          </div>

                          <div className={cx("violation-type")}>
                            <span className={cx("violation-content-title")}>
                              Type
                            </span>
                            {data?.global_type.map((item, index) => (
                              <span key={index}>{item.name}</span>
                            ))}
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <span className={cx("unviolation")}>No detectada</span>
                      </>
                    )}
                  </div>
                </div>

                <div className={cx("modal-argen")}>
                  <div className={cx("modal-label")}>Ley Mexicana</div>
                  <div className={cx("modal-violation", "display-violation")}>
                    {data?.mex_violation?.length > 0 ? (
                      <>
                        <span className={cx("violation")}>detectada</span>
                        <div className={cx("violation-content")}>
                          <div className={cx("violation-code")}>
                            <span className={cx("violation-content-title")}>
                              Code
                            </span>
                            {data?.mex_violation.map((item, index) => (
                              <span key={index}>{item.name}</span>
                            ))}
                          </div>

                          <div className={cx("violation-type")}>
                            <span className={cx("violation-content-title")}>
                              Type
                            </span>
                            {data?.mex_type.map((item, index) => (
                              <span key={index}>{item.name}</span>
                            ))}
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <span className={cx("unviolation")}>No detectada</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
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
        className={cx(
          "modal-caption-container",
          show ? "slide-in" : "slide-out"
        )}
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
            alt={dataImg.brand?.name}
            className={cx("modal-body-img")}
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
        className={cx("modal-container", show ? "slide-in" : "slide-out")}
        onClick={(e) => e.stopPropagation()}
      >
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
            className={cx("modal-img")}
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
                <span className={cx("violation")}>detectada</span>
                <div className={cx("violation-content")}>
                  <div className={cx("violation-code")}>
                    <span className={cx("violation-content-title")}>Code</span>
                    {detail.detection_result?.violation_code.map(
                      (item, index) => (
                        <span key={index}>{item.name}</span>
                      )
                    )}
                  </div>

                  <div className={cx("violation-type")}>
                    <span className={cx("violation-content-title")}>Type</span>
                    {detail.detection_result?.violation_types.map(
                      (item, index) => (
                        <span key={index}>{item.name}</span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className={cx("modal-argen")}>
              <div className={cx("modal-label")}>Ley Mexicana</div>
              <div className={cx("modal-violation", "display-violation")}>
                <span className={cx("violation")}>detectada</span>
                <div className={cx("violation-content")}>
                  <div className={cx("violation-code")}>
                    <span className={cx("violation-content-title")}>Code</span>
                    {detail.detection_result?.mex_violation_code.map(
                      (item, index) => (
                        <span key={index}>{item.name}</span>
                      )
                    )}
                  </div>

                  <div className={cx("violation-type")}>
                    <span className={cx("violation-content-title")}>Type</span>
                    {detail.detection_result?.mex_violation_types.map(
                      (item, index) => (
                        <span key={index}>{item.name}</span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Check = () => {


  const dispatch = useDispatch();

  const { data } = useSelector((state) => state.app);

  useEffect(() => {
    dispatch(getAllData());
  }, []);

  useEffect(() => {
    if (data) {
      setAllData(data.slice(0, 20));
    }
  }, [data]);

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
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const dataSearch = allData?.filter(
      (item) =>
        (item.detection_result.status === "VIOLATION" ||
          item.detection_result.status === "Detectada") &&
        (item.detection_result.mex_status === "VIOLATION" ||
          item.detection_result.mex_status === "Detectada")
    );
    setSearchValue(dataSearch);
  }, [allData]);

  const submitSearch = () => {
    const searchData = searchValue.filter((item) => {
      const valueFilter = item.caption
        .toLowerCase()
        .includes(value.toLowerCase());

      return valueFilter;
    });
    setIsSubmit(true);
    setDataSearchSubmit(searchData);
  };

  const [currentPage, setCurrentPage] = useState(0);
  const [recordsPerPage, setRecordsPerPage] = useState(5);
  const lastIndex = currentPage + recordsPerPage;
  const records = isSubmit
    ? dataSearchSubmit.slice(currentPage, lastIndex)
    : searchValue?.slice(currentPage, lastIndex);
  const npage = Math.ceil(
    isSubmit
      ? dataSearchSubmit.length / recordsPerPage
      : searchValue?.length / recordsPerPage
  );

  const handlePageClick = (data) => {
    setCurrentPage(data.selected);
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

  const [showSubmit, setShowSubmit] = useState(false);
  const [fileUpload, setFileUpload] = useState(null);
  const [textUpload, setTextUpload] = useState("");
  const [urlUpload, setUrlUpload] = useState("");
  const [descUpload, setDescUpload] = useState("");
  const { dataDetect, statusDetect, isLoadingDetect } = useSelector(
    (state) => state.app
  );

  const fileInputRef = useRef(null);
  const handleClickUpload = () => {
    fileInputRef.current.click();
  };

  const handleSubmit = async () => {
    const formData = {};
    if (fileUpload) {
      formData.image = fileUpload;
    }
    formData.text = textUpload;
    formData.desc = descUpload;

    try {
      if (fileUpload || textUpload) {
        dispatch(detectImg(formData));
        setFileUpload(null);
        setTextUpload("");
      } else if (urlUpload) {
        dispatch(detectUrl(urlUpload, descUpload));
        setUrlUpload("");
      }
    } catch (error) {
      console.error("Error in submission:", error);
    }
  };

  useEffect(() => {
    if (isLoadingDetect) {
      setShowSubmit(true);
    }
  }, [isLoadingDetect]);

  const {t} = useTranslation();
  const days = ["Do","Lu", "Ma", "Mi", "Ju", "Vi", "Sa", ];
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
      <span className={cx("title")}>ENVIAR DENUNICIA</span>
      <div className={cx("detect-list")}>
        <div className={cx("detect-item-text")}>
          <div className={cx("detect-item-content-text")}>
            <textarea
              cols={30}
              rows={10}
              placeholder="Ingrese el contenido que deseas probar"
              className={cx("textarea-input")}
              value={textUpload}
              onChange={(e) => setTextUpload(e.target.value)}
            />
          </div>
        </div>

        <div className={cx("detect-item-img")}>
          <div className={cx("detect-item-content-img")}>
            {fileUpload ? (
              <span>{fileUpload.name}</span>
            ) : (
              <>
                <div
                  className={cx("upload-img-wrapper")}
                  onClick={handleClickUpload}
                >
                  <FiUpload className={cx("upload-icon")} />
                </div>
              </>
            )}
            <input
              type="file"
              ref={fileInputRef}
              style={{ display: "none" }}
              onChange={(e) => setFileUpload(e.target.files[0])}
            />
          </div>
        </div>

        <span className={cx("detect-or")}>O:</span>

        <div className={cx("detect-item-url")}>
          <div className={cx("detect-item-url-input")}>
            <div className={cx("detect-item-content-url")}>
              <textarea
                placeholder="Pega la ruta que deseas probar"
                value={urlUpload}
                className={cx("textarea-input")}
                onChange={(e) => setUrlUpload(e.target.value)}
              />
              <FaRegPaste className={cx("upload-url-icon")} />
            </div>
          </div>
        </div>
      </div>

      <div className={cx("desc")}>
        <input
          placeholder="Por favor ingrese su correo electrónico"
          className={cx("detect-input-desc")}
          type="text"
        />

        <button className={cx("submit-btn")} onClick={handleSubmit}>
          Controlar
        </button>
      </div>

      <Link to="/" className={cx("link-desc-btn")}>
        Denunciar no cumple en otros entornos
      </Link>

      <div className={cx("home-violation")}>
        <div className={cx("filter-wrapper")}>
          <div className={cx("filter-content")}>
            <div className={cx("filter-left")}>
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

              <DatePicker
                showIcon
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

              <button className={cx("apply-btn")} onClick={submitSearch}>
                Descarga
              </button>
            </div>
            <div className={cx("paginate")}>
              <CustomPaginate
                npage={npage}
                handlePageClick={handlePageClick}
                currentPage={currentPage}
              />
            </div>
          </div>
        </div>
        <div className={cx("home-violation-container")}>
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
        </div>
      </div>

      <SubmitModal
        show={showSubmit}
        onHide={() => setShowSubmit(false)}
        data={dataDetect}
        isLoadingDetect={isLoadingDetect}
      />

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
    </div>
  );
};

export default Check;
