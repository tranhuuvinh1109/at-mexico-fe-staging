import React, { useEffect, useRef, useState } from "react";
import Styles from "./CheckMapping.module.scss";
import classNames from "classnames/bind";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useDispatch, useSelector } from "react-redux";
import { getLocation, updateStatusLocation } from "../../../redux/slices/app";
import CustomPaginate from "../../../components/CustomPaginate/CustomPaginate";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import exportCheckMappingToExcel from "../../../components/CustomDownload/CustomDownloadCheckMapping";
import { AiOutlineSearch } from "react-icons/ai";
import Image from "../../../components/Image/Image";
import images from "../../../assets/images/images";
import { IoClose } from "react-icons/io5";
import CustomSelectMapping from "../../../components/CustomSelectMapping/CustomSelectMapping";
import Paginate from "../../../components/Paginate/Paginate";
import { MdCalendarMonth } from "react-icons/md";
import { CircularProgress } from "@mui/material";
import useResponsive from "../../../hooks/useResponsive";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";
import { FaArrowCircleRight } from "react-icons/fa";
import { useTranslation } from "react-i18next";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: require("leaflet/dist/images/marker-icon.png"),
  iconRetinaUrl: require("leaflet/dist/images/marker-icon-2x.png"),
  shadowUrl: require("leaflet/dist/images/marker-shadow.png"),
});

const cx = classNames.bind(Styles);

const ImageModal = ({ show, onHide, images }) => {
  const swiperRef = useRef(null);
  const [data, setData] = useState({});
  useEffect(() => {
    if (show) {
      document.body.classList.add("modal-open");
      if (swiperRef.current) {
        swiperRef.current.slideTo(0, 0);
      }
    } else {
      document.body.classList.remove("modal-open");
    }
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [show]);

  useEffect(() => {
    setData(images);
  }, [images]);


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
          <h5 className={cx("modal-title")}>{data?.brand?.name}</h5>
          <button className={cx("close-edit-btn")} onClick={onHide}>
            <IoClose className={cx("close-icon")} />
          </button>
        </div>
        <div className={cx("modal-body")}>
          <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            className={cx("swiper-container")}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
          >
            {data?.imgs?.map((img, index) => (
              <SwiperSlide key={index} className={cx("swiper-slide")}>
                <Image
                  src={img}
                  alt={img}
                  className={cx("modal-img")}
                  layout="responsive"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

const parseDate = (date) => {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(year, month - 1, day);
};

const ConfirmStatusModal = ({
  show,
  data,
  onHide,
  isLoading,
  status,
  index,
  setStatus,
  setLocation,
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
      dispatch(updateStatusLocation(data, status, index));
      setLocation((prevData) =>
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

const CheckMapping = () => {
  const dispatch = useDispatch();
  const { dataLocation, statusUpdateLocation, isLoadingUpdateStatusLocation } =
    useSelector((state) => state.app);
  const { role } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(getLocation());
  }, [statusUpdateLocation]);

  useEffect(() => {
    if (dataLocation) {
      setLocation([...dataLocation].reverse());
    }
  }, [dataLocation]);

  const isDesktop = useResponsive("up", 960);

  const [location, setLocation] = useState([]);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(null);
  const [value, setValue] = useState("");
  const [searchValue, setSearchValue] = useState([]);
  const [dataSearchSubmit, setDataSearchSubmit] = useState([]);
  const [isSubmit, setIsSubmit] = useState(false);
  const [status, setStatus] = useState("");
  const [statusData, setStatusData] = useState("");
  const [showStatus, setShowStatus] = useState(false);
  const [modalImgShow, setModalImgShow] = useState(false);
  const [dataImg, setDataImg] = useState({});
  const [currentIndex, setCurrentIndex] = useState("");
  useEffect(() => {
    const data =
      role === "OPERATOR" || role === "SUPERVISOR"
        ? location
        : location?.filter(
          (item) => item.status === "send-email" || item.status === "success"
        );
    setSearchValue([...data].sort((a, b) => new Date(a.create_at) - new Date(b.create_at)));
  }, [location]);

  const sortedSearchValue = searchValue?.slice().sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

  const mapData = sortedSearchValue?.filter(
    (item) => item.status === "send-email"
  );

  const centerMap =
    mapData && mapData.length > 0 ? [mapData[0].lat, mapData[0].lng] : [0, 0];

  const markers = mapData?.map((item) => {
    return {
      position: [parseFloat(item.lat), parseFloat(item.lng)],
      label: `Infraccion #${item._id}`,
    };
  });
  console.log("markers", markers);

  const submitSearch = () => {
    const searchData = searchValue.filter((item) => {
      const dateSelect = parseDate(item.date);

      const dateFilter = endDate
        ? dateSelect >= startDate && dateSelect <= endDate
        : "all";

      const valueFilter = item.violation.name
        .toLowerCase()
        .includes(value.toLowerCase());

      return dateFilter && valueFilter;
    });
    setIsSubmit(true);
    setDataSearchSubmit(searchData);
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

  const currentPageRecords = records.length || 0;

  const startNumber =
    currentPageRecords < recordsPerPage
      ? currentPageRecords
      : npage - currentPage;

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

  const handleClickImg = (data) => {
    setModalImgShow(true);
    setDataImg(data);
  };

  const mappings = ["submit", "not-fault", "send-email", "success"];

  const handleChangeStatus = (status, data, index) => {
    setStatusData(data._id);
    setStatus(status);
    setShowStatus(true);
    setCurrentIndex(index);
  };

  const scrollContainerRef = useRef(null);
  const headersRef = useRef(null);

  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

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
    if (!isDesktop) return;

    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    scrollContainer.addEventListener('scroll', handleScroll);
    return () => {
      scrollContainer.removeEventListener('scroll', handleScroll);
    };
  }, [isDesktop]);


  const handleSwipe = () => {
    if (scrollContainerRef.current) {
      const nextElement = scrollContainerRef.current.nextElementSibling;
      const container = scrollContainerRef.current;
      container.scrollBy({
        left: 300,
        behavior: "smooth",
      });
    }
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
        <span className={cx("header-title")}>Seguimiento de ubicación</span>

        <div className={cx("map-container")}>
          <MapContainer
            center={[19.39609, -99.16488]}
            zoom={13}
            style={{ height: isDesktop ? "600px" : "400px", width: "100%" }}
            scrollWheelZoom={true}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            <MarkerClusterGroup
              chunkedLoading
            >
              {markers.map((marker, index) => (
                <Marker key={index} position={marker.position}>
                  <Popup>{marker.label}</Popup>
                </Marker>
              ))}
            </MarkerClusterGroup>
          </MapContainer>
        </div>
        <div className={cx("map-text")}>
          Disclaimer: CódigoLactancia México utiliza Openstreetmap, un proveedor externo de mapas, para identificar las ubicaciones de las infracciones reportadas como referencia visual. Se realizan actualizaciones periódicas para mejorar la precisión, pero el mapa no está bajo el control de ninguno de nuestros miembros ni socios. No se garantiza que la representación y el uso de límites, nombres geográficos, nombres de entidades y datos de ubicación relacionados que se muestran en el mapa estén libres de errores. Las direcciones proporcionadas por los usuarios en el formulario de denuncia en línea se utilizarán para tomar medidas relacionadas con las presuntas infracciones reportadas.
        </div>
      </div>
      <div className={cx("content")}>
        <div className={cx("filter-content")}>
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
          <button className={cx("apply-btn")} onClick={submitSearch}>
            Aplicar
          </button>
        </div>
        <div className={cx("display")}>
          <div className={cx("display-select")}>
            <div className={cx("filter-title")}>Muestra:</div>
            <div className={cx("custom-select")}>
              <select className={cx("select-input")} onChange={handleChange}>
                <option defaultValue={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
            </div>
          </div>
          <button
            className={cx("apply-btn")}
            onClick={() =>
              exportCheckMappingToExcel(searchValue, "check-mapping")
            }
          >
            Descargá tabla
          </button>
        </div>
      </div>
      {isDesktop &&
        <>
          <div className={cx("table-container")}>
            <div className={cx("col-left")}>
              <table className={cx("tbdata", "col-table")}>
                <thead className={cx("col-thead")}>
                  <tr>
                    <th width="5%" className={cx("left-table-title")}>
                      No
                    </th>
                    <th width="10%" className={cx("left-table-title")}>
                      Fecha de observación
                    </th>
                    <th width="10%" className={cx("left-table-title")}>
                      Ubicación reportada (Ciudad, Estado)
                    </th>
                    <th width="10%" className={cx("left-table-title")}>
                      Tipo de infracción (si se proporciona)
                    </th>
                    {(role === "OPERATOR" || role === "SUPERVISOR") ? (<>
                      <th width="5%" className={cx("left-table-title")}>
                        Compañía
                      </th>
                      <th width="5%" className={cx("left-table-title")}>
                        Marca
                      </th>
                    </>) : (<></>)}
                    <th width="15%" className={cx("left-table-title")}>
                      Foto
                    </th>
                  </tr>
                </thead>

                <tbody className={cx("tbdata")}>
                  {records?.map((item, index) => (
                    <tr className={cx("tr-boder")} key={index}>
                      <td className={cx("number")}>{item._id}</td>
                      <td className={cx("td-item")}>{item.date}</td>
                      <td className={cx("td-item")}>{item.city} / {item.state}</td>
                      <td className={cx("td-item")}>
                        <p>{(item.violation?.name === "Otro...") ? item.violation?.additionalInfo : item.violation?.name}</p>
                      </td>
                      {(role === "OPERATOR" || role === "SUPERVISOR") ? (<>
                        <td className={cx("td-item")}>
                          <p>{(item.company?.name === "Otro...") ? item.company?.additionalInfo : item.company?.name}</p>
                        </td><td className={cx("td-item")}>
                          <p>{(item.brand?.name === "Otro...") ? item.brand?.additionalInfo : item.brand?.name}</p>
                        </td>
                      </>) : (<></>)}
                      <td className={cx("image-wrapper")}>
                        <Image
                          src={item.imgs[0]}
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
                  className={cx("scroller", "syncscroll ", "scroll_same_time")}
                  ref={headersRef}
                >
                  <div className={cx("track")}>
                    <div className={cx("heading-special")}>
                      <p>Status</p>
                    </div>
                  </div>

                  {role === "OPERATOR" || role === "SUPERVISOR" ? (
                    <>
                      <div className={cx("track")}>
                        <div className={cx("heading")}>
                          <p>Nombre</p>
                        </div>
                      </div>

                      <div className={cx("track")}>
                        <div className={cx("heading-special")}>
                          <p>Correo Electrónico</p>
                        </div>
                      </div>

                      <div className={cx("track")}>
                        <div className={cx("heading")}>
                          <p>Teléfono</p>
                        </div>
                      </div>
                    </>
                  ) : (
                    <></>
                  )}
                  {(role !== "OPERATOR" && role !== "SUPERVISOR") ? (
                    <>
                      <div className={cx("track")}>
                        <div className={cx("heading")}>
                          <p>Compañía</p>
                        </div>
                      </div>

                      <div className={cx("track")}>
                        <div className={cx("heading")}>
                          <p>Marca</p>
                        </div>
                      </div>
                    </>) : (<></>)}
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
                      <div className={cx("entry-special")}>
                        {role === "OPERATOR" || role === "SUPERVISOR" ? (
                          item.status === "submit" ||
                            item.status === "send-email" ? (
                            <CustomSelectMapping
                              options={mappings}
                              selected={item.status}
                              onChange={(status) =>
                                handleChangeStatus(status, item, currentPage + index + 1)
                              }
                            />
                          ) : (
                            <span
                              className={cx(
                                "status-label",
                                item.status === "not-fault"
                                  ? "not-fault-hover"
                                  : item.status === "success"
                                    ? "success-hover"
                                    : "submit-hover"
                              )}
                            >
                              {item.status === "not-fault"
                                ? "No aplica"
                                : item.status === "success"
                                  ? "Medidas adoptadas"
                                  : "Se revisó la presunta infracción"}
                            </span>
                          )
                        ) : (
                          <span
                            className={cx(
                              "status-label",
                              item.status === "not-fault"
                                ? "not-fault-hover"
                                : item.status === "send-email"
                                  ? "send-email-hover"
                                  : item.status === "success"
                                    ? "success-hover"
                                    : "submit-hover"
                            )}
                          >
                            {item.status === "not-fault"
                              ? "No aplica"
                              : item.status === "send-email"
                                ? "Se detectó una presunta infracción"
                                : item.status === "success"
                                  ? "Medidas adoptadas"
                                  : "Se revisó la presunta infracción"}
                          </span>
                        )}
                      </div>
                    </div>

                    {role === "OPERATOR" || role === "SUPERVISOR" ? (
                      <>
                        <div className={cx("track")}>
                          <div className={cx("entry")}>
                            <p>{item.fullName}</p>
                          </div>
                        </div>

                        <div className={cx("track")}>
                          <div className={cx("entry-special")}>
                            <p>{item.email}</p>
                          </div>
                        </div>

                        <div className={cx("track", "col-telefono")}>
                          <div className={cx("entry")}>
                            <p>{item.phone}</p>
                          </div>
                        </div>
                      </>
                    ) : (
                      <></>
                    )}
                    {(role !== "OPERATOR" && role !== "SUPERVISOR") ? (<>
                      <div className={cx("track")}>
                        <div className={cx("entry")}>
                          <p>{(item.company?.name === "Otro...") ? item.company?.additionalInfo : item.company?.name}</p>
                        </div>
                      </div>

                      <div className={cx("track")}>
                        <div className={cx("entry")}>
                          <p>{(item.brand?.name === "Otro...") ? item.brand?.additionalInfo : item.brand?.name}</p>
                        </div>
                      </div>
                    </>) : (<></>)}

                  </div>
                ))}
              </div>

              <div className={cx("notify-swipe")} onClick={handleSwipe}>
                <span className={cx("notify-swipe-title")}>Deslizar</span>
                <FaArrowCircleRight className={cx("notify-swipe-icon")} />
              </div>
            </div>
          </div>
        </>}



      <div className={cx("display-mobile")}>
        {records.map((item, index) => (
          <div className={cx("card-mobile")} key={index}>
            <div className={cx("card-left")}>
              <Image src={item.imgs[0]} className={cx("card-image")} />
            </div>
            <div className={cx("card-right")}>
              <span className={cx("card-item")}>
                {item.city} / {item.state}
              </span>
              <span className={cx("card-item")}>{item.date}</span>
              <span className={cx("card-item")}>
                <p>{(item.violation?.name === "Otro...") ? item.violation?.additionalInfo : item.violation?.name}</p>


              </span>
              <span className={cx("card-item")}>
                {role === "OPERATOR" || role === "SUPERVISOR" ? (
                  item.status === "submit" || item.status === "send-email" ? (
                    <CustomSelectMapping
                      options={mappings}
                      selected={item.status}
                      onChange={(status) => handleChangeStatus(status, item, index)}
                    />
                  ) : (
                    <span
                      className={cx(
                        "status-label",
                        item.status === "not-fault"
                          ? "not-fault-hover"
                          : item.status === "success"
                            ? "success-hover"
                            : "submit"
                      )}
                    >
                      {item.status === "not-fault"
                        ? "Medidas adoptadas"
                        : item.status === "success"
                          ? "Medidas adoptadas"
                          : "Se revisó la presunta infracción"}
                    </span>
                  )
                ) : (
                  <span
                    className={cx(
                      "status-label",
                      item.status === "not-fault"
                        ? "not-fault-hover"
                        : item.status === "send-email"
                          ? "send-email-hover"
                          : item.status === "success"
                            ? "success"
                            : "submit"
                    )}
                  >
                    {item.status === "not-fault"
                      ? "Medidas adoptadas"
                      : item.status === "send-email"
                        ? "Se detectó una presunta infracción"
                        : item.status === "success"
                          ? "Medidas adoptadas"
                          : "Se revisó la presunta infracción"}
                  </span>
                )}
              </span>
            </div>
          </div>
        ))}
      </div>

      <Paginate npage={npage} handlePageClick={handlePageClick} />


      <ImageModal
        show={modalImgShow}
        onHide={() => setModalImgShow(false)}
        images={dataImg}
      />
      <ConfirmStatusModal
        show={showStatus}
        onHide={() => setShowStatus(false)}
        data={statusData}
        isLoading={isLoadingUpdateStatusLocation}
        status={status}
        index={currentIndex}
        setStatus={setStatus}
        setLocation={setLocation}
      />
    </div>
  );
};

export default CheckMapping;
