import React from "react";
import classNames from "classnames/bind";
import Styles from "./AboutUs.module.scss";
import Image from "../../../components/Image/Image";
import images from "../../../assets/images/images";
import { FaCircleCheck } from "react-icons/fa6";
import CustomSlider from "../../../components/CustomSlider/CustomSlider";

const cx = classNames.bind(Styles);

const AboutUs = () => {
  return (
    <div className={cx("wrapper")}>
      <span className={cx("title")}>¿Quiénes somos?</span>
      <div className={cx("content")}>
        <div className={cx("content-left")}>
          <span className={cx("content-left-title")}>CódigoLactancia México</span>
          <span className={cx("content-left-line")}></span>
          <span className={cx("content-left-text-header")}>
            Es una iniciativa colaborativa impulsada de diversas instituciones
            comprometidas con la protección y promoción de la lactancia materna,
            con el objetivo de monitorear y abordar las infracciones al Código
            Internacional de Comercialización de Sucedáneos de la Leche Materna
            y las regulaciones nacionales relacionadas.
          </span>
          <span className={cx("content-left-text-body")}>
            Esta iniciativa actúa como un mecanismo de vigilancia continua,
            detectando posibles infracciones de las normativas establecidas,
            como el Código Internacional de Comercialización de Sucedáneos de la
            Leche Materna y las resoluciones posteriores de la Asamblea Mundial
            de la Salud, así como las leyes nacionales. A través del análisis de
            contenido en redes sociales, sitios web, otras plataformas digitales
            y publicidad física. CódigoLactancia identifica la publicidad,
            promociones y estrategias de comercialización que podrían influir
            negativamente en las prácticas de lactancia materna o fomentar el
            uso inapropiado de sucedáneos de la leche materna y otros
            productos alimenticios para bebés.
          </span>
          <div className={cx("content-left-img-container")}>
            <Image
              src={images.aboutUs}
              alt={"about us"}
              className={cx("content-left-img")}
            />
          </div>
        </div>
        <div className={cx("content-right")}>
          <div className={cx("content-right-img-container")}>
            <Image
              src={images.aboutUs1}
              alt={"about us"}
              className={cx("content-right-img")}
            />
          </div>
          <div className={cx("content-right-item")}>
            <span className={cx("content-right-title")}>
              <FaCircleCheck className={cx("content-right-icon")} />
              Nuestra misión
            </span>
            <span className={cx("content-right-text")}>
              Buscamos crear un entorno que apoye y proteja la lactancia
              materna, garantizando que las familias reciban información precisa
              y ética sobre la alimentación infantil, libre de influencias
              comerciales indebidas (Conflicto de interés).
            </span>
            <span className={cx("content-right-subtext")}>
              La OMS define los conflictos de intereses (COI) como aquellas situaciones en las que un interés secundario que influye o tiene el potencial de
              influir indebidamente en la independencia y objetividad del juicio profesional o de las acciones relacionadas con su interés primario. Es decir,
              cuando una opinión profesional, atención o prescripción en este caso de fórmulas comerciales y alimentos infantiles, es influenciada indebidamente
              por un interés secundario (representado por la presión comercial de estas compañías para incrementar sus ventas) ajeno a su mayor beneficio que
              es la salud de niños y niñas.
              Algunos ejemplos de las actividades dirigidas al personal médico y que representan un conflicto de interés real o potencial son:
              <li>
                Las visitas de los representantes de la industria de fórmulas y alimentos comerciales infantiles
              </li>
              <li>
                Los folletos publicitarios
              </li>
              <li>
                La entrega de muestras de FCI
              </li>
              <li>
                El financiamiento de conferencias, revistas y sociedades científicas
              </li>
              <li>
                Los regalos y comidas
              </li>
            </span>
            <span className={cx("content-right-subtext")}>
              Bibliografía:
              <ol type="1">
                <li>
                  Health Organization W. Safeguarding against possible conflicts of interest in nutrition programmes Draft approach for the prevention and management
                  of conflicts of interest in the policy development and implementation of nutrition programmes at country level Report by the Director-General.
                  [cited 2023 Nov 27]; Available from: 
                  <a href="http://www.who.int/nutrition/consultation-doi/nutrition-tool.pdf" target="blank">http://www.who.int/nutrition/consultation-doi/nutrition-tool.pdf</a>.
                </li>
                <li>
                  United Nations Children’s Fund (UNICEF). Protecting Infant and Young Child Nutrition from Industry Interference and Conflicts of Interest. 2023.
                </li>
              </ol>
            </span>
          </div>
          <span className={cx("content-right-line")}></span>
          <div className={cx("content-right-item")}>
            <span className={cx("content-right-title")}>
              <FaCircleCheck className={cx("content-right-icon")} />
              Agradecimientos
            </span>
            <span className={cx("content-right-text")}>
              Al Instituto Nacional de Salud Pública (INSP) y a la Red
              Internacional de Grupos pro Alimentación Infantil (IBFAN) por su
              valiosa contribución y disposición de compartir algunas de las
              imágenes e ilustraciones que enriquecen nuestra plataforma.
            </span>
          </div>
        </div>
      </div>
      <div className={cx("content-bg")}>
        <div className={cx("content-bg-btns")}>
          <button className={cx("conten-bg-btn", "active")}>
            Objetivos Principales
          </button>

          <div className={cx("content-bg-line")}></div>
        </div>
        <span className={cx("content-bg-title")}>
          CódigoLactancia tiene como{" "}
          <span className={cx("content-bg-title-special")}>
            objetivos principales
          </span>{" "}
          crear una plataforma digital innovadora que permita:
        </span>
        <ol className={cx("content-bg-list")}>
          <li className={cx("content-bg-list-item")}>
            El monitoreo automatizado del cumplimiento de las normativas
            nacionales e internacionales relacionadas con la comercialización de
            alimentos y bebidas para lactantes, niñas y niños pequeños en
            entornos digitales.
          </li>
          <li className={cx("content-bg-list-item")}>
            La recepción, procesamiento y seguimiento de denuncias provenientes
            de particulares sobre posibles infracciones a estas normativas,
            tanto en entornos digitales como físicos.
          </li>
        </ol>
        <span className={cx("content-bg-text")}>
          Este enfoque dual permite que CódigoLactancia genere una vigilancia
          transparente y asertiva que combina la detección automatizada con la
          participación activa de la ciudadanía, que permita evidenciar las
          prácticas inadecuadas de la publicidad, venta y promoción de fórmulas
          comerciales infantiles y otros productos que interfieren con la lactancia.
        </span>
      </div>
      <div className={cx("space")}></div>
      <div className={cx("content-footer")}>
        <span className={cx("content-footer-title")}>
          <span className={cx("content-footer-title-special")}>
            Instituciones aliadas
          </span>{" "}
          de la vigilancia y el monitoreo
        </span>
        <CustomSlider />
      </div>
      <div className={cx("space")}></div>
    </div>
  );
};

export default AboutUs;
