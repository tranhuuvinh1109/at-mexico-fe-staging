import React from "react";
import classNames from "classnames/bind";
import Styles from "./LegalFramework.module.scss";
import Image from "../../../components/Image/Image";
import images from "../../../assets/images/images";

const cx = classNames.bind(Styles);

const LegalFramework = () => {
  return (
    <div className={cx("wrapper")}>
      <span className={cx("title")}>MARCO LEGAL</span>
      <div className={cx("bg")}>
        <Image src={images.legal} alt="Legal Bg" className={cx("bg-img")} />
      </div>
      <div className={cx("content")}>
        <div className={cx("content-left")}>
          <div className={cx("content-header")}>
            <span className={cx("content-title")}>Código Internacional de</span>
            <span className={cx("content-title")}>
              Comercialización de Sucedáneos de la
            </span>
            <span className={cx("content-title")}>Leche Materna</span>
          </div>
          <span className={cx("content-line")}></span>
          <span className={cx("content-text")}>
            Es un conjunto de normas diseñado para regular la promoción y venta
            de productos que sustituyen la leche materna, como las fórmulas
            infantiles, biberones y chupetes. Su objetivo principal es proteger
            y promover la lactancia materna, asegurando que las madres reciban
            información adecuada y no sean influenciadas por estrategias de
            marketing agresivas o engañosas que desmotiven la lactancia. El
            código prohíbe la publicidad directa de estos productos al público,
            incentivos a los profesionales de la salud para recomendarlos, y la
            distribución gratuita de muestras.
          </span>
          <Image
            src={images.legalIcon}
            alt="Legal Icon"
            className={cx("content-left-icon")}
          />
        </div>
        <div className={cx("content-right")}>
          <div className={cx("content-right-header")}>
            <span className={cx("content-right-header")}>
              Regulación nacional e internacional
            </span>
          </div>
          <div className={cx("content-wrapper")}>
            <div className={cx("content-item-left")}>
              <div className={cx("content-item-logo")}>
                <Image
                  src={images.legalNation}
                  alt="Legal Logo"
                  className={cx("content-item-logo-img")}
                />
              </div>
              <span className={cx("content-item-title")}>Leyes Nacionales</span>
              <ul className={cx("content-item-list")}>
                <li className={cx("content-item-list-item")}>
                  Reglamento de la Ley General de Salud en Materia de Publicidad
                </li>
                <li className={cx("content-item-list-item")}>
                  Ley General de Salud
                </li>
                <li className={cx("content-item-list-item")}>
                  Reglamento de Control Sanitario de Productos y Servicios
                </li>
                <li className={cx("content-item-list-item")}>
                  NOM-051-SCFI/SSA1-2010, Especificaciones generales de
                  etiquetado para alimentos y bebidas no alcohólicas
                  preenvasados - Información comercial y sanitaria
                </li>
                <li className={cx("content-item-list-item")}>
                  NOM-131-SSA1-2012, Productos y servicios. Fórmulas
                  para lactantes, de continuación y para necesidades
                  especiales de nutrición
                </li>
                <li className={cx("content-item-list-item")}>
                  NOM-007-SSA2-2016, Para la atención de la mujer
                  durante el embarazo, parto y puerperio, y de la
                  persona recién nacida
                </li>
                <li className={cx("content-item-list-item")}>
                  PROY-NOM-050-SSA2-2018, Para el fomento, protección y apoyo a la lactancia materna
                </li>
                <li className={cx("content-item-list-item")}>
                  Iniciativa Hospital Amigo del Niño y de la Niña
                </li>
              </ul>

              <Image
                src={images.legalIconFooter}
                alt="Legal Footer Icon"
                className={cx("content-item-footer-map")}
              />
            </div>
            <div className={cx("content-item-right")}>
              <div className={cx("content-item-logo")}>
                <Image
                  src={images.legalInternational}
                  alt="Legal Logo"
                  className={cx("content-item-logo-img")}
                />
              </div>
              <span className={cx("content-item-title")}>
                Leyes Internacionales
              </span>
              <ul className={cx("content-item-list")}>
                <li className={cx("content-item-list-item")}>
                  Código Internacional de Comercialización de Sucedáneos de la leche Materna
                </li>
                <li className={cx("content-item-list-item")}>
                  Resoluciones Posteriores de la OMS
                </li>
                <li className={cx("content-item-list-item")}>
                  Iniciativa Hospital Amigo del Niño y de la Niña
                </li>
              </ul>
              <Image
                src={images.legalIconFooter1}
                alt="Legal Footer Icon"
                className={cx("content-item-footer")}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegalFramework;
