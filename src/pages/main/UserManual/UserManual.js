import React, { useEffect, useState } from "react";
import classNames from "classnames/bind";
import Styles from "./UserManual.module.scss";
import Image from "../../../components/Image/Image";
import images from "../../../assets/images/images";
import CustomSliderBg from "../../../components/CustomSliderBg/CustomSliderBg";
import { Link, useNavigate } from "react-router-dom";

import { IoSearchOutline } from "react-icons/io5";
import { FiSearch } from "react-icons/fi";

const cx = classNames.bind(Styles);

const UserManual = () => {
  const [searchValue, setSearchValue] = useState("");
  const [userManualContent, setUserManualContent] = useState([]);

  const resourceCenterContent = JSON.parse(
    localStorage.getItem("resourceCenterContent")

  );
  console.log("resourceCenterContent", resourceCenterContent);

  const navigate = useNavigate();

  useEffect(() => {
    const content = [...document.querySelectorAll("span")].map(
      (el) => el.textContent
    );
    const contentFilter = content.filter(
      (item) => item.trim() !== "" && item.trim().length > 2
    );
    const result = [...new Set(contentFilter)];

    setUserManualContent(result);
  }, []);


  const handleSearch = () => {
    const query = searchValue.trim().toLowerCase();

    const inResourceCenter = resourceCenterContent.some(item =>
      item.toLowerCase().includes(query)
    );
    if (inResourceCenter) {
      return navigate("/resource-center", {
        state: { highlight: query }
      });
      ;
    }

    const spans = Array.from(document.querySelectorAll("span"));
    const foundSpan = spans.find(span =>
      span.textContent.trim().toLowerCase().includes(query)
    );

    if (foundSpan) {
      foundSpan.scrollIntoView({ behavior: "smooth", block: "center" });

      foundSpan.classList.add("highlight-search");
      setTimeout(() => {
        foundSpan.classList.remove("highlight-search");
      }, 2000);
    } else {
      console.log("Search value not found in any content");
    }
  };



  return (
    <div className={cx("wrapper")}>
      <div className={cx("video-banner")}>
        <CustomSliderBg />
      </div>
      <div className={cx("content")}>
        <div className={cx("content-header")}>
          <div className={cx("content-header-left")}>
            <span className={cx("content-title")}>Manual del usuario</span>
            <span className={cx("content-line")}></span>
            <span className={cx("content-desc")}>
              Manual de Usuario para Identificar Infracciones al Código de
              Comercialización de Sucedáneos de la Leche Materna de la OMS.
            </span>
            <span className={cx("content-text")}>
              El Código de Comercialización de Sucedáneos de la Leche Materna
              de la OMS tiene como finalidad proteger la lactancia materna,
              asegurar que los padres reciban información precisa y evitar
              prácticas que puedan inducirlos a reemplazar la lactancia
              materna por sucedáneos. Este manual describe cómo identificar
              infracciones al Código y busca empoderarte para proteger
              la lactancia materna y apoyar a las familias en la toma
              de decisiones informadas sobre la alimentación infantil.
            </span>
          </div>
          <div className={cx("content-header-right")}>
            <Image
              src={images.legalIconFooter1}
              alt="User Manual Icon"
              className={cx("content-icon")}
            />
          </div>
        </div>
        <div className={cx("content-body")}>
          <div className={cx("content-body-left")}>
            <div className={cx("content-item-wrapper")}>
              <div className={cx("content-icon-wrapper")}>
                <FiSearch className={cx("content-item-icon")} />
              </div>
              <div className={cx("content-item")}>
                <span className={cx("content-item-title")}>
                  1. Publicidad Directa al Público
                </span>
                <span className={cx("content-item-title-desc")}>
                  ¿Qué buscar?
                </span>
                <span className={cx("content-item-text")}>
                  Anuncios o promociones de fórmulas comerciales infantiles,
                  biberones, chupones y otros productos sustitutos de la
                  leche materna en medios de comunicación masivos,
                  como televisión, revistas, redes sociales o sitios
                  web accesibles al público en general. Publicidad que
                  promueva el uso de estos productos como necesarios o
                  superiores a la lactancia materna.
                </span>
                <div className={cx("content-item-text-bottom")}>
                  <span className={cx("content-item-title-desc")}>
                    Ejemplo de infracción:
                  </span>
                  <span className={cx("content-item-text")}>
                    {" "}
                    Una empresa de fórmula láctea publica un anuncio
                    en redes sociales mostrando a un bebé saludable
                    con el mensaje "Para un desarrollo perfecto desde
                    el primer día".
                  </span>
                </div>
              </div>
            </div>

            <div className={cx("content-item-wrapper")}>
              <div className={cx("content-icon-wrapper")}>
                <FiSearch className={cx("content-item-icon")} />
              </div>
              <div className={cx("content-item")}>
                <span className={cx("content-item-title")}>
                  2. Distribución de Muestras Gratuitas
                </span>
                <span className={cx("content-item-title-desc")}>
                  ¿Qué buscar?
                </span>
                <span className={cx("content-item-text")}>
                  Sucedáneos de la leche materna (fórmulas comerciales
                  infantiles, biberones, chupones, etc.) entregados gratuitamente
                  a las madres, padres o cuidadores. Muestras gratuitas en
                  hospitales, clínicas, centros de salud o en eventos para
                  padres y familias.
                </span>
                <div className={cx("content-item-text-bottom")}>
                  <span className={cx("content-item-title-desc")}>
                    Ejemplo de infracción:
                  </span>
                  <span className={cx("content-item-text")}>
                    {" "}
                    Un hospital entrega muestras gratuitas de fórmula comercial
                    infantil a las madres al momento de darles de alta.
                  </span>
                </div>
              </div>
            </div>

            <div className={cx("content-item-wrapper")}>
              <div className={cx("content-icon-wrapper")}>
                <FiSearch className={cx("content-item-icon")} />
              </div>
              <div className={cx("content-item")}>
                <span className={cx("content-item-title")}>
                  3. Materiales Promocionales o Educativos Proporcionados por
                  Empresas
                </span>
                <span className={cx("content-item-title-desc")}>
                  ¿Qué buscar?
                </span>
                <span className={cx("content-item-text")}>
                  Folletos, afiches, videos, o cualquier tipo de material
                  proporcionado por empresas de fórmulas comerciales infantiles
                  con la intención de promocionar sus productos. Material que
                  enfatice beneficios del producto sin informar adecuadamente
                  sobre las ventajas de la lactancia materna.
                </span>
                <div className={cx("content-item-text-bottom")}>
                  <span className={cx("content-item-title-desc")}>
                    Ejemplo de infracción:
                  </span>
                  <span className={cx("content-item-text")}>
                    {" "}
                    Una clínica distribuye folletos patrocinados por una marca
                    de fórmula que promueven el uso de la fórmula para un "mejor
                    desarrollo infantil".
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className={cx("content-body-right")}>
            <div className={cx("content-item-wrapper")}>
              <div className={cx("content-icon-wrapper")}>
                <FiSearch className={cx("content-item-icon")} />
              </div>
              <div className={cx("content-item")}>
                <span className={cx("content-item-title")}>
                  4. Regalos o Incentivos
                </span>
                <span className={cx("content-item-title-desc")}>
                  ¿Qué buscar?
                </span>
                <span className={cx("content-item-text")}>
                  Cualquier obsequio, descuento o incentivo financiero
                  ofrecido por fabricantes o distribuidores de fórmulas
                  comerciales infantiles, ya sea a los padres o al
                  personal de salud. También, incentivos para que los
                  profesionales de la salud promuevan o recomienden
                  dichos productos.
                </span>
                <div className={cx("content-item-text-bottom")}>
                  <span className={cx("content-item-title-desc")}>
                    Ejemplo de infracción:
                  </span>
                  <span className={cx("content-item-text")}>
                    {" "}
                    Una marca de fórmula ofrece a los médicos un
                    descuento en productos si recomiendan la marca
                    a los padres.
                  </span>
                </div>
              </div>
            </div>
            <div className={cx("content-item-wrapper")}>
              <div className={cx("content-icon-wrapper")}>
                <FiSearch className={cx("content-item-icon")} />
              </div>
              <div className={cx("content-item")}>
                <span className={cx("content-item-title")}>
                  5. Información Engañosa o Comparativa
                </span>
                <span className={cx("content-item-title-desc")}>
                  ¿Qué buscar?
                </span>

                <li className={cx("content-item-text")}>
                  Mensajes que sugieren que la fórmula comercial infantil
                  es equivalente o superior a la leche materna.
                </li>
                <li className={cx("content-item-text")}>
                  Comparaciones engañosas de beneficios nutricionales 
                  o de desarrollo que favorezcan los productos 
                  sucedáneos sobre la lactancia.
                </li>
                <div className={cx("content-item-text-bottom")}>
                  <span className={cx("content-item-title-desc")}>
                    Ejemplo de infracción:
                  </span>
                  <span className={cx("content-item-text")}>
                    {" "}
                    Un anuncio que afirma que la fórmula "es tan buena
                    como la leche materna" o que "contiene todos los
                    nutrientes para el desarrollo ideal del bebé".
                  </span>
                </div>
              </div>
            </div>
            <div className={cx("content-item-wrapper")}>
              <div className={cx("content-icon-wrapper")}>
                <FiSearch className={cx("content-item-icon")} />
              </div>
              <div className={cx("content-item")}>
                <span className={cx("content-item-title")}>
                  6. Apoyo Financiero de Empresas a Actividades de Salud o
                  Educación
                </span>
                <span className={cx("content-item-title-desc")}>
                  ¿Qué buscar?
                </span>
                <span className={cx("content-item-text")}>
                  Actividades educativas o de salud que reciban financiamiento
                  de compañías de fórmulas comerciales infantiles sin aclarar la
                  independencia del evento. Eventos de salud infantil o charlas
                  que aparentan ser imparciales pero son patrocinados por
                  fabricantes de fórmula o sucedáneos.
                </span>
                <div className={cx("content-item-text-bottom")}>
                  <span className={cx("content-item-title-desc")}>
                    Ejemplo de infracción:
                  </span>
                  <span className={cx("content-item-text")}>
                    {" "}
                    Un taller de cuidado infantil en un hospital patrocinado por
                    una marca de fórmula sin aclaración de la fuente de
                    patrocinio.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={cx("spacing")}>
        <span className={cx("spacing-title")}>
          Cómo Reportar una Posible Infracción:
        </span>
        <span className={cx("spacing-content")}>
          Si identificas alguna de estas prácticas, ingresa a la sección{" "}
          <Link to="/jot-form" className={cx("spacing-content-special")}>
            “DENUNCIAR”
          </Link>
        </span>
        <span className={cx("spacing-content")}>
          Documenta la situación, incluyendo fotos, descripciones y detalles de
          la empresa o institución involucrada.
        </span>
        <span className={cx("spacing-content")}>
          Difunde esta información para generar conciencia y promover el
          cumplimiento del Código.
        </span>
      </div>
      <div className={cx("footer")}>
        <Image
          src={images.cardIcon}
          className={cx("footer-icon")}
          alt="Footer Icon"
        />
        <div className={cx("footer-content")}>
          <div className={cx("footer-img-wrapper")}>
            <Image
              src={images.userManualIcon}
              alt="User Manual Icon"
              className={cx("footer-content-icon")}
            />
          </div>
          <div className={cx("footer-content-wrapper")}>
            <span className={cx("footer-content-title")}>GUÍA DE USUARIO</span>
            <span className={cx("footer-content-desc")}>
              ¡Encuentra respuestas al instante!
            </span>
            <div className={cx("footer-content-search")}>
              <input
                className={cx("footer-content-input")}
                type="text"
                placeholder="Busca tu pregunta aquí..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              ></input>
              <div className={cx("search-btn")}>
                <IoSearchOutline
                  className={cx("search-icon")}
                  onClick={handleSearch}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={cx("spacing")}></div>
    </div>
  );
};

export default UserManual;
