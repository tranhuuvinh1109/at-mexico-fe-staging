import React, { useEffect, useRef, useState } from "react";
import classNames from "classnames/bind";
import Styles from "./Home.module.scss";
import { AiOutlineSearch } from "react-icons/ai";
import Image from "../../../components/Image/Image";
import images from "../../../assets/images/images";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getAllData, getLocation } from "../../../redux/slices/app";
import useResponsive from "../../../hooks/useResponsive";
import CustomPaginate from "../../../components/CustomPaginate/CustomPaginate";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useTranslation } from "react-i18next";
import { IoMdLink } from "react-icons/io";
import { MdCalendarMonth } from "react-icons/md";
import { IoClose } from "react-icons/io5";
import { IoArrowBackOutline } from "react-icons/io5";
import { FaPlus } from "react-icons/fa";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import exportToExcel from "../../../components/CustomDownload/CustomDownload";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import video from "../../../assets/videos/spanish-voice-over.mp4";
import CountUp from 'react-countup';
import { registerLocale } from "react-datepicker";
import es from "date-fns/locale/es";
import enUS from "date-fns/locale/en-US";
import "../../../utils/i18n";


registerLocale("es", es);
registerLocale("en", enUS);


delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: require("leaflet/dist/images/marker-icon.png"),
  iconRetinaUrl: require("leaflet/dist/images/marker-icon-2x.png"),
  shadowUrl: require("leaflet/dist/images/marker-shadow.png"),
});

Chart.register(ArcElement, Tooltip, Legend);

const cx = classNames.bind(Styles);

const coverTimestampToDate = (timestamp) => {
  const date = new Date(timestamp * 1000);
  return date.toISOString().split("T")[0];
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
                {detail.detection_result?.status === "VIOLATION" ||
                  detail.detection_result?.status === "Detectada" ? (
                  <>
                    <span className={cx("violation")}>detectada</span>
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
                        {detail.detection_result?.violation_types.map(
                          (item, index) => (
                            <span key={index}>{item.name}</span>
                          )
                        )}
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
                {detail.detection_result?.mex_status === "VIOLATION" ||
                  detail.detection_result?.mex_status === "Detectada" ? (
                  <>
                    <span className={cx("violation")}>detectada</span>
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
                        {detail.detection_result?.mex_violation_types.map(
                          (item, index) => (
                            <span key={index}>{item.name}</span>
                          )
                        )}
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
      </div>
    </div>
  );
};

const PopupModal = ({ show, onHide }) => {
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
        className={cx("modal-popup", show ? "slide-in" : "slide-out")}
        onClick={(e) => e.stopPropagation()}
      >
        <span className={cx("modal-popup-header")}>
          Fórmulas comerciales infantiles y más
        </span>
        <div className={cx("modal-popup-body")}>
          <ul className={cx("popup-list")}>
            <li className={cx("popup-item")}>
              <Image
                src={images.popup}
                alt="popup"
                className={cx("popup-img")}
              />
              <span className={cx("popup-title")}>
                Fórmulas comerciales infantiles:
              </span>
              <span className={cx("popup-line")}></span>
              <div className={cx("popup-content")}>
                <span className={cx("popup-content-item")}>
                  o Fórmula para lactantes (0 a 6 meses)
                </span>
                <span className={cx("popup-content-item")}>
                  o Fórmula de continuación (6 a 12 meses)
                </span>
                <span className={cx("popup-content-item")}>
                  o Fórmula de crecimiento (a partir de los 12 meses)
                </span>
              </div>
            </li>
            <li className={cx("popup-item")}>
              <Image
                src={images.popup1}
                alt="popup"
                className={cx("popup-img")}
              />
              <span className={cx("popup-title")}>
                Otros productos lácteos:
              </span>
              <span className={cx("popup-line")}></span>
              <div className={cx("popup-content")}>
                <span className={cx("popup-content-item")}>
                  Incluyendo aquellos diseñados para ser utilizados como
                  sustitutos de la leche materna.
                </span>
              </div>
            </li>
            <li className={cx("popup-item")}>
              <Image
                src={images.popup2}
                alt="popup"
                className={cx("popup-img")}
              />
              <span className={cx("popup-title")}>
                Alimentos y bebidas complementarios:
              </span>
              <span className={cx("popup-line")}></span>
              <div className={cx("popup-content")}>
                <span className={cx("popup-content-item")}>
                  Todos los alimentos complementarios que se administran con
                  biberón a niños menores de 36 meses, cuando se promocionan o
                  se presentan como adecuados para reemplazar parcial o
                  totalmente la leche materna.
                </span>
              </div>
            </li>
            <li className={cx("popup-item")}>
              <Image
                src={images.popup3}
                alt="popup"
                className={cx("popup-img")}
              />
              <span className={cx("popup-title")}>Biberones y chupones:</span>
              <span className={cx("popup-line")}></span>
              <div className={cx("popup-content")}>
                <span className={cx("popup-content-item")}>
                  Productos que pueden interferir con la lactancia materna.
                </span>
              </div>
            </li>
          </ul>
          <div className={cx("popup-text")}>
            Si tu deseo es amamantar o apoyar este proceso es mejor NO utilizar
            biberón
            <Image
              src={images.popupIcon}
              alt="Popup icon"
              className={cx("popup-icon")}
            />
          </div>

          <button className={cx("popup-btn")} onClick={onHide}>
            Continuar
          </button>

          <div className={cx("popup-footer")}>
            <span className={cx("popup-footer-title")}>Fuentes:</span>
            <ul className={cx("popup-footer-list")}>
              <li className={cx("popup-footer-item")}>
                World Health Organization . (1981). International Code of
                Marketing of Breastmilk Substitutes. Geneva: WHO.
              </li>
              <li className={cx("popup-footer-item")}>
                Guidance on ending the inappropriate promotion of foods for
                infants and young children: implementation manual. Geneva: World
                Health Organization; 2017. Licence: CC BY-NC-SA 3.0 IGO
              </li>
              <li className={cx("popup-footer-item")}>
                Pérez-Escamilla R, Tomori C, Hernández-Cordero S, et al.
                Breastfeeding: crucially important, but increasingly challenged
                in a market-driven world. Lancet. 2023 Feb
                11;401(10375):472-485. doi: 10.1016/S0140-6736(22)01932-8. Epub
                2023 Feb 7. Erratum in: Lancet. 2023 Mar 18;401(10380):916. doi:
                10.1016/S0140-6736(23)00410-5. PMID: 36764313.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

const getDatepickerLocale = (lng) => {
  console.log(lng);

  switch (lng) {
    case "en":
      return "en";
    case "mex":
      return "es";
    default:
      return "en";
  }
};


const Home = () => {
  const dispatch = useDispatch();
  const { data, dataLocation } = useSelector((state) => state.app);

  const isDesktop = useResponsive("up", 960);

  useEffect(() => {
    dispatch(getAllData());
    dispatch(getLocation());
  }, []);

  useEffect(() => {
    if (data) {
      setAllData(data);
    }
  }, [data]);

  useEffect(() => {
    if (dataLocation) {
      setLocation(dataLocation);
    }
  }, [dataLocation]);

  const [allData, setAllData] = useState([]);
  const [location, setLocation] = useState([]);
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

  const mapData = location?.filter(
    (item) => item.status === "send-email"
  );

  const markers = mapData?.map((item, index) => ({
    position: [parseFloat(item.lat), parseFloat(item.lng)],
    label: `Marker ${index + 1}`,
  }));

  useEffect(() => {
    const dataSearch = allData?.filter((item) => item.status === "Publicar");
    setSearchValue(dataSearch);
  }, [allData]);

  const linkCrawlFB = searchValue?.filter((item) =>
    item.link.includes("facebook")
  ).length;

  const linkCrawlInsta = searchValue?.filter((item) =>
    item.link.includes("instagram")
  ).length;

  const brands = searchValue?.map((item) => item.brand.name);

  const listBrand = brands.reduce((list, item) => {
    list[item] = (list[item] || 0) + 1;
    return list;
  }, {});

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

      return valueFilter && dateFilter;
    });
    setIsSubmit(true);
    setDataSearchSubmit(searchData);
  };

  const [currentPage, setCurrentPage] = useState(0);
  const [recordsPerPage, setRecordsPerPage] = useState(isDesktop ? 4 : 2);

  const startIndex = currentPage * recordsPerPage;
  const endIndex = Math.min(
    startIndex + recordsPerPage,
    isSubmit ? dataSearchSubmit.length : searchValue?.length
  );

  const records = isSubmit
    ? dataSearchSubmit.slice(startIndex, endIndex)
    : searchValue?.slice(startIndex, endIndex);

  const npage = Math.ceil(
    isSubmit
      ? dataSearchSubmit.length / recordsPerPage
      : searchValue?.length / recordsPerPage
  );

  const handlePageClick = (data) => {
    setCurrentPage(data.selected);
  };

  const handleNextPage = () => {
    if (currentPage < npage - 1) {
      const newPage = currentPage + 1;
      setCurrentPage(newPage);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      const newPage = currentPage - 1;
      setCurrentPage(newPage);
    }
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
  const { t, i18n } = useTranslation();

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
      <div className={cx("banner")}>
        <div className={cx("img-container")}>
          <div className={cx("inner-img")}>
            <Image
              src={images.bannerIcon}
              className={cx("icon-img")}
              alt="about-img"
            />
            <Image
              src={images.bannerIcon1}
              className={cx("icon-img", "icon-positions")}
              alt="about-img"
            />
          </div>
          <div className={cx("logo")}>
            <Image
              src={images.logo}
              className={cx("codigo-img")}
              alt="about-img"
            />
          </div>
          <div className={cx("inner-img")}>
            <Image
              src={images.bannerIcon2}
              className={cx("icon-banner")}
              alt="about-img"
            />
          </div>
        </div>
        <div className={cx("banner-content")}>
          Monitoreo de publicidad engañosa de fórmulas comerciales infantiles y
          más
          <button
            className={cx("banner-btn")}
            onClick={() => setShowPopup(true)}
          >
            <FaPlus className={cx("banner-icon")} />
          </button>
        </div>
      </div>

      <div className={cx("sos-container")}>
        <div className={cx("left-section")}>
          <div className={cx("video-container")}>
            <iframe
              className={cx("video")}
              src="https://www.youtube.com/embed/Y_NWAO6coC8"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
            {/* <video className={cx("video")} controls>
              <source src={video} type="video/mp4" />
            </video> */}
          </div>
          <div className={cx("overlay")}>
            <div className={cx("caption")}>¿Cómo utilizar esta plataforma?</div>
          </div>
        </div>

        <div className={cx("right-section")}>
          <div className={cx("sos-line")}></div>

          <Image
            src={images.sosIcon}
            alt="sos icon"
            className={cx("sos-icon")}
          />
          <div className={cx("sos-content")}>
            <h2 className={cx("sos-title")}>CódigoLactancia México</h2>
            <span className={cx("sos-text")}>
              Es una innovadora plataforma digital diseñada para monitorear de
              forma automatizada el cumplimiento de la normatividad
              internacional y nacional relacionada con la comercialización de
              alimentos y bebidas dirigidos a lactantes, niñas y niños de corta
              edad en entornos virtuales, además de la recepción, procesamiento
              y seguimiento de denuncias provenientes de particulares sobre
              posibles infracciones a estas normativas, tanto en entornos
              digitales como físicos.
            </span>
          </div>
        </div>
      </div>

      <div className={cx("card-container")}>
        <h2 className={cx("card-group-title")}>
          ¡Encuentra respuestas al instante!
        </h2>
        <div className={cx("card-group")}>
          <div className={cx("card")}>
            <Image
              src={images.card}
              alt="Detecta automáticamente infracciones"
              className={cx("card-img")}
            />
            <div className={cx("card-body")}>
              <h3 className={cx("card-group-sub-title")}>
                Detectar automaticamente infracciones
              </h3>
              <p className={cx("card-content")}>
                Detectar y alertar automáticamente el incumplimiento de la
                legislación nacional e internacional sobre la comercialización
                inadecuada de sucedáneos de la leche materna, fórmulas
                comerciales infantiles, biberones y chupones.
              </p>
            </div>
          </div>
          <div className={cx("card")}>
            <Image
              src={images.card1}
              alt="Denuncia revisada"
              className={cx("card-img")}
            />
            <div className={cx("card-body")}>
              <h3 className={cx("card-group-sub-title-spec")}>
                Denuncia revisada
              </h3>
              <p className={cx("card-content")}>
                Verificar infracciones publicitarias en redes y sitios
                web según solicitudes, pegando enlaces o cargando
                imágenes en CódigoLactancia.
              </p>
            </div>
          </div>
          <div className={cx("card")}>
            <Image
              src={images.card2}
              alt="Supervisión de infracciones"
              className={cx("card-img")}
            />
            <div className={cx("card-body")}>
              <h3 className={cx("card-group-sub-title")}>
                Supervisión de infracciones
              </h3>
              <p className={cx("card-content")}>
                Monitorear el incumplimiento al Código en redes sociales
                y sitios web hasta el cumplimiento normativo
                de etiquetas de sucedáneos y fórmulas infantiles.
              </p>
            </div>
          </div>
          <Image
            src={images.cardIcon}
            alt="card icon"
            className={cx("card-icon")}
          />
        </div>
      </div>

      <div className={cx("diagram-container")}>
        <div className={cx("header")}>
          <span className={cx("header-left")}>
            CódigoLactancia en el Código
          </span>
          <span className={cx("header-right")}>
            Código Internacional de Comercialización de Sucedáneos de la Leche
            Materna
          </span>
        </div>
        <div className={cx("header-line")}>
          <Image
            src={images.mapIcon}
            alt="Map Icon"
            className={cx("map-icon")}
          />
          <div className={cx("line")}></div>
        </div>

        <div className={cx("content")}>
          <div className={cx("stats-container")}>
            <span className={cx("status-title")}>Estado de denuncia</span>
            <div
              className={cx("pie-chart-group")}
              style={{ display: "flex", gap: "4rem" }}
            >
              <div className={cx("pie-chart-col-left")}>
                <div className={cx("pie-chart")}>
                  <h4 className={cx("pie-chart-title")}>
                    Infracciones Detectadas{" "}
                  </h4>
                  <div className={cx("pie")} style={{ "--p": 100 }}>
                    {
                      location.filter((item) => item.status === "send-email")
                        .length
                    }
                  </div>
                </div>
                <div className={cx("pie-chart")}>
                  <h4 className={cx("pie-chart-title")}>
                    Infracciones a la regulación nacional
                  </h4>
                  <div className={cx("pie")} style={{ "--p": 100 }}>
                    {
                      location.filter((item) => item.status === "send-email")
                        .length
                    }
                  </div>
                </div>
                <div className={cx("pie-chart")}>
                  <h4 className={cx("pie-chart-title")}>
                    Denuncias que no aplican
                  </h4>
                  <div className={cx("pie")} style={{ "--p": 100 }}>
                    {
                      location.filter((item) => item.status === "irrelevant")
                        .length
                    }
                  </div>
                </div>
              </div>
              <div className={cx("pie-chart-col-right")}>
                <div className={cx("pie-chart")}>
                  <h4 className={cx("pie-chart-title")}>
                    Infracciones al código{" "}
                  </h4>
                  <div className={cx("pie")} style={{ "--p": 100 }}>
                    {
                      location.filter((item) => item.status === "send-email")
                        .length
                    }
                  </div>
                </div>
                <div className={cx("pie-chart")}>
                  <h4 className={cx("pie-chart-title")}>
                    Denuncias en proceso
                  </h4>
                  <div className={cx("pie")} style={{ "--p": 100 }}>
                    {location.filter((item) => item.status === "submit").length}
                  </div>
                </div>
                <div className={cx("pie-chart")}>
                  <h4 className={cx("pie-chart-title")}>
                    No se puede detectar
                  </h4>
                  <div className={cx("pie")} style={{ "--p": 100 }}>
                    {
                      location.filter((item) => item.status === "not-fault")
                        .length
                    }
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={cx("map-container")}>
            <h3>Mapa de Infracciones</h3>
            <MapContainer
              center={[19.422843999999998, -99.17397245077007]}
              zoom={13}
              style={{ height: isDesktop ? "600px" : "400px", width: "100%" }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              />
              {markers.map((marker, index) => (
                <Marker key={index} position={marker.position}>
                  {/* <Popup>{marker.label}</Popup> */}
                </Marker>
              ))}
            </MapContainer>
            <span className={cx("map-text")}>
              CódigoLactancia México utiliza Openstreetmap, un proveedor externo de mapas, para identificar las ubicaciones de las infracciones reportadas como referencia visual.
              Se realizan actualizaciones periódicas para mejorar la precisión, pero el mapa no está bajo el control de ninguno de nuestros miembros ni socios. No se garantiza que
              la representación y el uso de límites, nombres geográficos, nombres de entidades y datos de ubicación relacionados
              que se muestran en el mapa estén libres de errores. Las direcciones proporcionadas por los usuarios en el formulario de denuncia en línea se utilizarán para tomar
              medidas relacionadas con las presuntas infracciones reportadas.
            </span>
          </div>

          <div className={cx("mix-container")}>
            <div className={cx("social-container")}>
              <div className={cx("social-title")}>
                Cantidad de infracciones en redes sociales
              </div>
              <div className={cx("inner-social-container")}>
                <div className={cx("social-content")}>
                  <FontAwesomeIcon
                    icon={faGlobe}
                    className={cx("social-icon")}
                  />
                  <span>
                    <CountUp
                      end={searchValue.length - linkCrawlFB - linkCrawlInsta}
                      duration={3}
                      enableScrollSpy
                      scrollSpyOnce
                    />
                  </span>
                  <span className={cx("social-desc")}>Páginas Web</span>
                </div>
                <div className={cx("social-content")}>
                  <FaFacebook className={cx("social-icon")} />
                  <CountUp
                    end={linkCrawlFB}
                    duration={3}
                    enableScrollSpy
                    scrollSpyOnce
                  />
                  <span className={cx("social-desc")}>Facebook</span>
                </div>
                <div className={cx("social-content")}>
                  <FaInstagram className={cx("social-icon")} />
                  <CountUp
                    end={linkCrawlInsta}
                    duration={3}
                    enableScrollSpy
                    scrollSpyOnce
                  />
                  <span className={cx("social-desc")}>Instagram</span>
                </div>
              </div>
            </div>

            <div className={cx("company-container")}>
              <span className={cx("company-title")}>
                Cantidad de infracciones por parte de las empresas
              </span>
              <div className={cx("table-wrapper")}>
                <table className={cx("company-table")}>
                  <tbody>
                    {Object.entries(listBrand).map((item, index) => (
                      <tr key={index}>
                        {item.map((value) => (
                          <td key={value}>{value}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={cx("home-violation")}>
        <div className={cx("home-violation-title")}>Infracciones</div>
        <div className={cx("filter-wrapper")}>
          <div className={cx("filter-content")}>
            <div className={cx("filter-left")}>
              <div className={cx("filter-left-wrapper")}>
                <div className={cx("search")}>
                  <input
                    value={value}
                    type="text"
                    className={cx("search-input")}
                    placeholder="Ingrese la información de búsqueda"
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
              </div>

              <button className={cx("submit-search")} onClick={submitSearch}>
                <AiOutlineSearch className={cx("submit-search-icon")} />
              </button>

              <button
                className={cx("apply-btn")}
                onClick={() => exportToExcel(searchValue, "detectionData")}
              >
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
          {isDesktop ? (
            <button
              className={cx("prev-btn")}
              onClick={handlePrevPage}
            ></button>
          ) : (
            ""
          )}

          {records?.map((item, index) => (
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
                {isDesktop
                  ? `${item.caption.slice(0, 90)}...`
                  : `${item.caption.slice(0, 60)}...`}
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
                      item.detection_result.mex_status === "VIOLATION" ||
                        item.detection_result.mex_status === "Detectada"
                        ? "detect-violation"
                        : "detect-nonviolation"
                    )}
                  >
                    {item.detection_result.mex_status === "VIOLATION" ||
                      item.detection_result.mex_status === "Detectada"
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
                      item.detection_result.status === "VIOLATION" ||
                        item.detection_result.status === "Detectada"
                        ? "detect-violation"
                        : "detect-nonviolation"
                    )}
                  >
                    {item.detection_result.status === "VIOLATION" ||
                      item.detection_result.status === "Detectada"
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
          ))}
          {isDesktop ? (
            <button
              className={cx("next-btn")}
              onClick={handleNextPage}
            ></button>
          ) : (
            ""
          )}
        </div>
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

      <PopupModal show={showPopup} onHide={() => setShowPopup(false)} />
    </div>
  );
};

export default Home;
