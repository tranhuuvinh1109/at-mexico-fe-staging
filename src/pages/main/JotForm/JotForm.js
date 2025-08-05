import React, { useEffect, useRef, useState } from "react";
import Styles from "./JotForm.module.scss";
import classNames from "classnames/bind";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { IoCalendarClearOutline } from "react-icons/io5";
import { FaRegPaste } from "react-icons/fa6";
import { FiUpload } from "react-icons/fi";
import CustomSelect from "../../../components/CustomSelect/CustomSelect";
import Image from "../../../components/Image/Image";
import images from "../../../assets/images/images";
import { Link } from "react-router-dom";
import { submitJotForm } from "../../../redux/slices/app";
import { useDispatch, useSelector } from "react-redux";
import { CircularProgress } from "@mui/material";
import { FaCheckCircle } from "react-icons/fa";
import { MdCalendarMonth } from "react-icons/md";
import { setDate } from "date-fns";
import { useTranslation } from "react-i18next";

const cx = classNames.bind(Styles);

const locations = ["Hospital", "Comercio", "Página Web", "Otro..."];

const brands = ["Nestle", "Nuk", "Similac", "Otro..."];

const companies = [
  {
    name: "Nestle",
    brands: [
      "Baby & me",
      "Gerber",
      "NAN",
      "Nido",
      "Nestum",
      "Goodstart",
      "Althera",
      "Alafaré",
      "Alfamino",
      "Good Care",
      "Cerelac",
      "Otro...",
    ],
  },
  {
    name: "FrieslandCampina",
    brands: ["Friso Gold", "Otro..."],
  },
  {
    name: "MeadJohnson",
    brands: [
      "Club enfaBebé",
      "Enfamil",
      "Enfagrow",
      "Nutramigen",
      "Pregestimil",
      "Otro...",
    ],
  },
  {
    name: "Siegfried Rhein S.A.",
    brands: ["NutriBaby", "Otro..."],
  },
  {
    name: "Abbott",
    brands: ["Similac", "Pediasure", "Isomil", "Otro..."],
  },
  {
    name: "Lactalis/Sanulac",
    brands: ["Alula Gold", "Progress Gold", "Otro..."],
  },
  {
    name: "Philips",
    brands: ["Avent", "Otro..."],
  },
  {
    name: "Evenflo",
    brands: ["Evenflo", "Otro..."],
  },
  {
    name: "Chicco",
    brands: ["Chicco", "Otro..."],
  },
  {
    name: "Kabrita",
    brands: ["Kabrita", "Otro..."],
  },
  {
    name: "Genomma lab",
    brands: ["Novamil", "Otro..."],
  },
  {
    name: "Danone / Nutricia",
    brands: ["Nutrilon", "Otro..."],
  },
  {
    name: "Danone",
    brands: ["Danonino", "Bonafont kids", "Otro..."],
  },
  {
    name: "Nucitec",
    brands: ["Alpha Pro", "Otro..."],
  },
  {
    name: "Holle",
    brands: ["Holle Organic", "Holle Bio", "Otro..."],
  },
  {
    name: "Otro...",
    brands: ["Otro..."],
  },
];

const products = [
  "Fórmula infantil",
  "Fórmula de seguimiento",
  "Fórmulas especiales",
  "Leche condensada",
  "Alimentos complementarios",
  "Biberones",
  "chupones",
  "Otro...",
];

const violations = [
  "Publicidad",
  "Promoción en establecimiento de salud",
  "Contacto directo de la compañía con madres",
  "Donación de productos a un establecimiento de salud",
  "Muestras gratuitas",
  "Regalos a trabajadores de salud",
  "Regalos a madres",
  "Etiquetado",
  "Promoción en punto de venta",
  "Patrocinio",
  "Otro...",
];

const dataAddress = {
  country: "Mexico",
  states: [
    {
      name: "Aguascalientes",
      towns: [
        {
          name: "Aguascalientes",
          cities: [
            {
              name: "Centro",
              postCode: "20000",
            },
            {
              name: "San Marcos",
              postCode: "20070",
            },
            {
              name: "Morelos",
              postCode: "20290",
            },
            {
              name: "Los Bosques",
              postCode: "20120",
            },
            {
              name: "Villa Teresa",
              postCode: "20130",
            },
            {
              name: "Altavista",
              postCode: "20240",
            },
            {
              name: "Gremial",
              postCode: "20020",
            },
          ],
        },
        {
          name: "Jesús María",
          cities: [
            { name: "Chichimeco", postCode: "20927" },
            { name: "La Cardona", postCode: "20925" },
            { name: "Paseos de la Providencia", postCode: "20922" },
            { name: "El Calvario", postCode: "20923" },
            { name: "Los Vázquez", postCode: "20924" },
          ],
        },
        {
          name: "Calvillo",
          cities: [
            { name: "Centro", postCode: "20800" },
            { name: "La Panadera", postCode: "20810" },
            { name: "La Labor", postCode: "20830" },
            { name: "Ejidal", postCode: "20840" },
            { name: "Piedras Chinas", postCode: "20850" },
          ],
        },
        {
          name: "San Francisco de los Romo",
          cities: [
            { name: "Ex Viñedos Guadalupe", postCode: "20300" },
            { name: "Paseos de la Providencia", postCode: "20320" },
            { name: "La Ribera", postCode: "20310" },
            { name: "San José del Barranco", postCode: "20330" },
            { name: "Estrella", postCode: "20340" },
          ],
        },
        {
          name: "Rincón de Romos",
          cities: [
            { name: "Centro", postCode: "20400" },
            { name: "Hidalgo", postCode: "20410" },
            { name: "La Merced", postCode: "20420" },
            { name: "El Saucillo", postCode: "20430" },
            { name: "Francisco Villa", postCode: "20440" },
          ],
        },
        {
          name: "Pabellón de Arteaga",
          cities: [
            { name: "Centro", postCode: "20670" },
            { name: "El Progreso", postCode: "20672" },
            { name: "Las Ánimas", postCode: "20674" },
            { name: "Emiliano Zapata", postCode: "20675" },
            { name: "Plutarco Elías Calles", postCode: "20676" },
          ],
        },
        {
          name: "Asientos",
          cities: [
            { name: "Guadalupe", postCode: "20710" },
            { name: "Bimbaletes", postCode: "20712" },
            { name: "Pilotos", postCode: "20713" },
            { name: "Los Campos", postCode: "20714" },
            { name: "Villa Juárez", postCode: "20715" },
          ],
        },
        {
          name: "Tepezalá",
          cities: [
            { name: "Centro", postCode: "20600" },
            { name: "Santa Cruz", postCode: "20602" },
            { name: "La Labor", postCode: "20610" },
            { name: "El Refugio", postCode: "20612" },
            { name: "Los Sauces", postCode: "20614" },
          ],
        },
        {
          name: "El Llano",
          cities: [
            { name: "Palo Alto", postCode: "20357" },
            { name: "San Isidro", postCode: "20358" },
            { name: "Ojo de Agua de Crucitas", postCode: "20360" },
            { name: "El Huizache", postCode: "20362" },
            { name: "El Conejal", postCode: "20364" },
          ],
        },
        {
          name: "Cosío",
          cities: [
            { name: "Centro", postCode: "20460" },
            { name: "Refugio de Providencia", postCode: "20463" },
            { name: "Las Chichihuas", postCode: "20465" },
            { name: "La Punta", postCode: "20457" },
            { name: "San Jacinto", postCode: "20468" },
          ],
        },
        {
          name: "San José de Gracia",
          cities: [
            { name: "Centro", postCode: "20500" },
            { name: "Boca de Túnel", postCode: "20503" },
            { name: "El Bajío", postCode: "20510" },
            { name: "San Antonio de los Ríos", postCode: "20513" },
            { name: "Potrerillo", postCode: "20515" },
          ],
        },
      ],
    },
    {
      name: "Baja California",
      towns: [
        {
          name: "Mexicali",
          cities: [
            { name: "Centro", postCode: "21000" },
            { name: "Valle de Puebla", postCode: "21010" },
            { name: "San Felipe", postCode: "21050" },
            { name: "González Ortega", postCode: "21060" },
            { name: "Los Encinos", postCode: "21070" },
            { name: "El Indio", postCode: "21100" },
            { name: "La Chinesca", postCode: "21080" },
            { name: "Ejido Puebla", postCode: "21110" },
          ],
        },
        {
          name: "Tijuana",
          cities: [
            { name: "Nueva Tijuana", postCode: "22000" },
            { name: "Playas de Tijuana", postCode: "22010" },
            { name: "Otay Centenario", postCode: "22400" },
            { name: "La Mesa", postCode: "22300" },
            { name: "Zona Río", postCode: "22320" },
            { name: "Pueblo Amigo", postCode: "22330" },
            { name: "La Presa", postCode: "22350" },
            { name: "Lomas de la Presa", postCode: "22360" },
          ],
        },
        {
          name: "Playas de Rosarito",
          cities: [
            { name: "Alamar", postCode: "22710" },
            { name: "Primo Tapia", postCode: "22720" },
          ],
        },
        {
          name: "Ensenada",
          cities: [
            { name: "Centro", postCode: "22800" },
            { name: "Maneadero", postCode: "22810" },
            { name: "Valle de Guadalupe", postCode: "22850" },
            { name: "El Sauzal", postCode: "22830" },
            { name: "San Antonio de las Minas", postCode: "22860" },
            { name: "San Vicente", postCode: "22870" },
            { name: "La Misión", postCode: "22880" },
            { name: "Playas de Ensenada", postCode: "22890" },
          ],
        },
        {
          name: "Tecate",
          cities: [
            { name: "Centro", postCode: "21400" },
            { name: "Tecate Centro", postCode: "21410" },
            { name: "El Hongo", postCode: "21420" },
            { name: "La Rumorosa", postCode: "21430" },
            { name: "Valle de las Palmas", postCode: "21440" },
          ],
        },
      ],
    },
    {
      name: "Baja California Sur",
      towns: [
        {
          name: "La Paz",
          cities: [
            { name: "Centro", postCode: "23000" },
            { name: "El Conchalito", postCode: "23010" },
            { name: "Pueblo Nuevo", postCode: "23060" },
            { name: "El Centenario", postCode: "23080" },
            { name: "Camino Real", postCode: "23100" },
            { name: "Lomas de Palmira", postCode: "23140" },
            { name: "La Pasión", postCode: "23150" },
            { name: "San Fernando", postCode: "23200" },
            { name: "Todos Santos", postCode: "23300" },
            { name: "El Triunfo", postCode: "23350" },
            { name: "Las Cañadas", postCode: "23370" },
            { name: "La Ventana", postCode: "23380" },
            { name: "Los Planes", postCode: "23400" },
            { name: "San Bartolo", postCode: "23430" },
            { name: "El Sargento", postCode: "23450" },
            { name: "La Rivera", postCode: "23470" },
            { name: "El Cardonal", postCode: "23460" },
            { name: "El Pescadero", postCode: "23490" },
            { name: "Los Barriles", postCode: "23400" },
          ],
        },
        {
          name: "Los Cabos",
          cities: [
            { name: "Cabo San Lucas", postCode: "23450" },
            { name: "El Médano", postCode: "23453" },
            { name: "Pedregal", postCode: "23454" },
            { name: "San José del Cabo", postCode: "23400" },
            { name: "La Playa", postCode: "23406" },
            { name: "Cabo del Sol", postCode: "23407" },
            { name: "Palmilla", postCode: "23408" },
            { name: "El Tule", postCode: "23410" },
            { name: "Las Viñas", postCode: "23420" },
          ],
        },
        {
          name: "Mulegé",
          cities: [
            { name: "Miraflores", postCode: "23440" },
            { name: "San Ignacio", postCode: "23830" },
            { name: "Santa Rosalía", postCode: "23880" },
          ],
        },
        {
          name: "Ensenada",
          cities: [{ name: "Bahía de Los Ángeles", postCode: "23750" }],
        },
        {
          name: "Loreto",
          cities: [
            { name: "San Juan de los Planes", postCode: "23880" },
            { name: "San Javier", postCode: "23900" },
          ],
        },
      ],
    },
    {
      name: "Campeche",
      towns: [
        {
          name: "Campeche",
          cities: [
            { name: "Centro", postCode: "24000" },
            { name: "San Francisco", postCode: "24010" },
            { name: "Santa Lucia", postCode: "24020" },
            { name: "Carmelitas", postCode: "24030" },
            { name: "Guayabal", postCode: "24040" },
            { name: "Fovissste", postCode: "24050" },
            { name: "Unidad Habitacional", postCode: "24060" },
            { name: "Villas del Mar", postCode: "24070" },
            { name: "Bellavista", postCode: "24080" },
            { name: "La Trinidad", postCode: "24100" },
            { name: "Maderas", postCode: "24110" },
            { name: "Rancho San José", postCode: "24120" },
            { name: "San José de la Montaña", postCode: "24130" },
            { name: "Estación de Baca", postCode: "24140" },
          ],
        },
        {
          name: "Ciudad del Carmen",
          cities: [
            { name: "Centro", postCode: "24100" },
            { name: "Isla de Carmen", postCode: "24110" },
            { name: "Santa Rosalía", postCode: "24120" },
            { name: "El Carmen", postCode: "24130" },
            { name: "Pemex", postCode: "24140" },
          ],
        },
        {
          name: "Champotón",
          cities: [
            { name: "Centro", postCode: "24200" },
            { name: "Zona Industrial", postCode: "24210" },
            { name: "El Palmar", postCode: "24220" },
            { name: "Colonia Nueva", postCode: "24230" },
            { name: "San Martín de la Cruz", postCode: "24240" },
            { name: "San Antonio de Padua", postCode: "24250" },
          ],
        },
        {
          name: "Escárcega",
          cities: [
            { name: "Centro", postCode: "24300" },
            { name: "Grupo 30", postCode: "24310" },
            { name: "Nueva Esperanza", postCode: "24320" },
            { name: "San Nicolás", postCode: "24330" },
          ],
        },
        {
          name: "Hopelchén",
          cities: [
            { name: "Centro", postCode: "24400" },
            { name: "Nunkiní", postCode: "24410" },
            { name: "Buenavista", postCode: "24420" },
            { name: "Bécal", postCode: "24430" },
            { name: "Chiná", postCode: "24440" },
          ],
        },
        {
          name: "Candelaria",
          cities: [
            { name: "Centro", postCode: "24500" },
            { name: "Sabancuy", postCode: "24510" },
            { name: "Isla Aguada", postCode: "24520" },
          ],
        },
        {
          name: "Calakmul",
          cities: [
            { name: "Xpujil", postCode: "24600" },
            { name: "Conhuás", postCode: "24610" },
            { name: "Zoh Laguna", postCode: "24620" },
            { name: "Nunkiní", postCode: "24630" },
          ],
        },
        {
          name: "Calkiní",
          cities: [
            { name: "5 de Febrero", postCode: "24700" },
            { name: "San José", postCode: "24710" },
            { name: "Noh-Bec", postCode: "24720" },
            { name: "Nunkiní", postCode: "24730" },
            { name: "El Zacatal", postCode: "24740" },
          ],
        },
      ],
    },
    {
      name: "Chiapas",
      towns: [
        {
          name: "Tuxtla Gutiérrez",
          cities: [
            { name: "Centro", postCode: "29000" },
            { name: "Terán", postCode: "29010" },
            { name: "Las Palmas", postCode: "29020" },
            { name: "El Rosario", postCode: "29030" },
            { name: "San Agustín", postCode: "29040" },
            { name: "La Misión", postCode: "29050" },
            { name: "El Jobo", postCode: "29060" },
            { name: "La Aurora", postCode: "29070" },
            { name: "Ladrilleros", postCode: "29080" },
            { name: "La Candelaria", postCode: "29090" },
            { name: "San Juan de los Llanos", postCode: "29100" },
            { name: "San Nicolás", postCode: "29110" },
          ],
        },
        {
          name: "Chiapa de Corzo",
          cities: [
            { name: "Centro", postCode: "29130" },
            { name: "Chiapas de Corzo", postCode: "29150" },
          ],
        },
        {
          name: "Ocozocoautla",
          cities: [{ name: "Centro", postCode: "29140" }],
        },
        {
          name: "San Cristóbal de las Casas",
          cities: [
            { name: "Centro", postCode: "29200" },
            { name: "La Hormiga", postCode: "29210" },
            { name: "Guadalupe", postCode: "29220" },
            { name: "El Cascajal", postCode: "29230" },
            { name: "Las Violetas", postCode: "29240" },
            { name: "Tierra y Libertad", postCode: "29250" },
          ],
        },
        {
          name: "Tapachula",
          cities: [
            { name: "Centro", postCode: "30700" },
            { name: "Villas Tapachula", postCode: "30710" },
            { name: "El Triunfo", postCode: "30720" },
            { name: "Las Animas", postCode: "30730" },
            { name: "La Sabana", postCode: "30740" },
            { name: "Santa Cecilia", postCode: "30750" },
            { name: "Ciudad Hidalgo", postCode: "30760" },
          ],
        },
        {
          name: "Comitán de Domínguez",
          cities: [
            { name: "Centro", postCode: "30100" },
            { name: "La Independencia", postCode: "30110" },
            { name: "Santa Cecilia", postCode: "30120" },
            { name: "5 de Febrero", postCode: "30130" },
            { name: "Pueblo Nuevo", postCode: "30140" },
            { name: "El Calvario", postCode: "30150" },
            { name: "Las Palmas", postCode: "30160" },
            { name: "El Cerrillo", postCode: "30170" },
            { name: "La Esperanza", postCode: "30180" },
            { name: "Las Granjas", postCode: "30190" },
          ],
        },
        {
          name: "Reforma",
          cities: [
            { name: "Centro", postCode: "30200" },
            { name: "La Libertad", postCode: "30210" },
          ],
        },
        {
          name: "Cintalapa",
          cities: [
            { name: "Centro", postCode: "30400" },
            { name: "El Porvenir", postCode: "30410" },
            { name: "Bella Vista", postCode: "30420" },
            { name: "San Sebastián", postCode: "30430" },
            { name: "La Primavera", postCode: "30440" },
            { name: "La Libertad", postCode: "30450" },
          ],
        },
        {
          name: "Simojovel",
          cities: [
            { name: "Centro", postCode: "30500" },
            { name: "Las Margaritas", postCode: "30510" },
          ],
        },
        {
          name: "Tuxtla Chico",
          cities: [{ name: "Centro", postCode: "30600" }],
        },
        {
          name: "Pijijiapan",
          cities: [{ name: "Centro", postCode: "30730" }],
        },
        {
          name: "Mazapa de Madero",
          cities: [
            { name: "Centro", postCode: "30800" },
            { name: "El Retiro", postCode: "30810" },
          ],
        },
        {
          name: "Chicomuselo",
          cities: [{ name: "Centro", postCode: "30900" }],
        },
      ],
    },
    {
      name: "Chihuahua",
      towns: [
        {
          name: "Chihuahua",
          cities: [
            { name: "Centro", postCode: "31000" },
            { name: "Lomas de Poleo", postCode: "31010" },
            { name: "Héroes de la Revolución", postCode: "31020" },
            { name: "El Sauz", postCode: "31030" },
            { name: "Villas del Sol", postCode: "31040" },
            { name: "San Felipe del Real", postCode: "31050" },
            { name: "La Campana", postCode: "31060" },
            { name: "Las Ánimas", postCode: "31070" },
            { name: "Cerro Grande", postCode: "31080" },
            { name: "Villa Juárez", postCode: "31090" },
            { name: "El Palomar", postCode: "31100" },
            { name: "San Ignacio", postCode: "31110" },
            { name: "Nuevo Chihuahua", postCode: "31120" },
          ],
        },
        {
          name: "Ciudad Juárez",
          cities: [
            { name: "Centro", postCode: "32000" },
            { name: "Zaragoza", postCode: "32010" },
            { name: "Infonavit Juárez", postCode: "32020" },
            { name: "El Barreal", postCode: "32030" },
            { name: "Ladrillera", postCode: "32040" },
            { name: "Campestre", postCode: "32050" },
            { name: "Altavista", postCode: "32060" },
            { name: "El Águila", postCode: "32070" },
            { name: "Gómez Morín", postCode: "32080" },
            { name: "Praderas del Sol", postCode: "32090" },
            { name: "Del Real", postCode: "32100" },
            { name: "Pueblito", postCode: "32110" },
            { name: "Satélite", postCode: "32120" },
            { name: "La Cuesta", postCode: "32130" },
          ],
        },
        {
          name: "Casas Grandes",
          cities: [{ name: "Centro", postCode: "32300" }],
        },
        {
          name: "Villa Ahumada",
          cities: [{ name: "Centro", postCode: "32310" }],
        },
        {
          name: "La Junta",
          cities: [{ name: "Centro", postCode: "32320" }],
        },
        {
          name: "Delicias",
          cities: [
            { name: "Centro", postCode: "33000" },
            { name: "Benito Juárez", postCode: "33010" },
            { name: "Riberas del Bravo", postCode: "33020" },
            { name: "La Campiña", postCode: "33030" },
            { name: "El Venadito", postCode: "33040" },
            { name: "Revolución", postCode: "33050" },
            { name: "Santa Fe", postCode: "33060" },
            { name: "San Juan", postCode: "33070" },
          ],
        },
        {
          name: "Hidalgo del Parral",
          cities: [
            { name: "Centro", postCode: "33800" },
            { name: "La Loma", postCode: "33810" },
            { name: "Villa de la Paz", postCode: "33820" },
            { name: "San José", postCode: "33830" },
            { name: "San Felipe", postCode: "33840" },
            { name: "Colonia Nueva", postCode: "33850" },
            { name: "Los Alamitos", postCode: "33860" },
            { name: "Reforma", postCode: "33870" },
            { name: "La Esperanza", postCode: "33880" },
          ],
        },
        {
          name: "Nonoava",
          cities: [{ name: "Centro", postCode: "33990" }],
        },
        {
          name: "Bocoyna",
          cities: [{ name: "Centro", postCode: "33400" }],
        },
        {
          name: "Moris",
          cities: [{ name: "Centro", postCode: "33500" }],
        },
        {
          name: "Guerrero",
          cities: [{ name: "Centro", postCode: "33600" }],
        },
        {
          name: "Janos",
          cities: [{ name: "Centro", postCode: "33700" }],
        },
      ],
    },
    {
      name: "Ciudad de México (CDMX)",
      towns: [
        {
          name: "Cuauhtémoc",
          cities: [
            { name: "Centro", postCode: "6000" },
            { name: "Roma Norte", postCode: "6700" },
            { name: "Roma Sur", postCode: "6710" },
            { name: "Condesa", postCode: "6140" },
            { name: "Guerrero", postCode: "6300" },
            { name: "Doctores", postCode: "6720" },
          ],
        },
        {
          name: "Miguel Hidalgo",
          cities: [
            { name: "Polanco", postCode: "11510" },
            { name: "Lomas de Chapultepec", postCode: "11000" },
            { name: "Ampliación Palmas", postCode: "11560" },
            { name: "Tacubaya", postCode: "6160" },
          ],
        },
        {
          name: "Álvaro Obregón",
          cities: [
            { name: "Santa Fe", postCode: "1210" },
            { name: "Pedregal", postCode: "1900" },
            { name: "San Ángel", postCode: "1000" },
            { name: "San Pedro de los Pinos", postCode: "1700" },
            { name: "Bosques de las Lomas", postCode: "5100" },
            { name: "Las Águilas", postCode: "1170" },
          ],
        },
        {
          name: "Benito Juárez",
          cities: [
            { name: "Mixcoac", postCode: "3910" },
            { name: "Del Valle", postCode: "3100" },
            { name: "Narvarte", postCode: "3020" },
            { name: "Santa Cruz Atoyac", postCode: "3310" },
          ],
        },
        {
          name: "Gustavo A. Madero",
          cities: [
            { name: "La Villa", postCode: "7050" },
            { name: "Lindavista", postCode: "7300" },
            { name: "Tlatelolco", postCode: "2000" },
          ],
        },
        {
          name: "Venustiano Carranza",
          cities: [
            { name: "Candelaria", postCode: "15800" },
            { name: "Moctezuma", postCode: "15900" },
            { name: "Morelos", postCode: "15360" },
            { name: "San Juan de Aragón", postCode: "15000" },
          ],
        },
        {
          name: "Iztacalco",
          cities: [
            { name: "Centro", postCode: "8800" },
            { name: "Portero", postCode: "8810" },
            { name: "Barrio San Francisco", postCode: "8830" },
          ],
        },
        {
          name: "Iztapalapa",
          cities: [
            { name: "Santiago Tepalcapa", postCode: "9500" },
            { name: "Cerro de la Estrella", postCode: "9410" },
            { name: "Santa Martha Acatitla", postCode: "9430" },
            { name: "Santa Fe", postCode: "9440" },
          ],
        },
        {
          name: "Xochimilco",
          cities: [
            { name: "Centro", postCode: "16000" },
            { name: "San Gregorio Atlapulco", postCode: "16040" },
            { name: "La Candelaria", postCode: "16260" },
          ],
        },
        {
          name: "Coyoacán",
          cities: [
            { name: "Chimalistac", postCode: "4300" },
            { name: "Villa Coyoacán", postCode: "4000" },
            { name: "Viveros Dávila", postCode: "4110" },
            { name: "Copilco", postCode: "4500" },
            { name: "Pedregal de Carrasco", postCode: "4700" },
            { name: "Pino Suárez", postCode: "4200" },
            { name: "Barrio San Diego", postCode: "4150" },
          ],
        },
        {
          name: "Tlalpan",
          cities: [
            { name: "Centro", postCode: "14000" },
            { name: "San Pedro Mártir", postCode: "14050" },
            { name: "La Joya", postCode: "14100" },
          ],
        },
        {
          name: "Magdalena Contreras",
          cities: [
            { name: "Centro", postCode: "4800" },
            { name: "La Era", postCode: "4910" },
          ],
        },
        {
          name: "Azcapotzalco",
          cities: [
            { name: "Centro", postCode: "2000" },
            { name: "Industrial Vallejo", postCode: "2200" },
          ],
        },
        {
          name: "Tláhuac",
          cities: [
            { name: "Los Reyes", postCode: "13300" },
            { name: "Xalpa", postCode: "13410" },
            { name: "La Loma", postCode: "13420" },
            { name: "Olivos", postCode: "13430" },
            { name: "La Asunción", postCode: "13440" },
          ],
        },
      ],
    },
    {
      name: "Coahuila",
      towns: [
        {
          name: "Saltillo",
          cities: [
            { name: "Centro", postCode: "25000" },
            { name: "Lomas de la Sierra", postCode: "25010" },
            { name: "Real de Castillo", postCode: "25020" },
            { name: "Nueva Aurora", postCode: "25030" },
            { name: "La Aurora", postCode: "25040" },
            { name: "San Luis", postCode: "25050" },
            { name: "San José", postCode: "25060" },
            { name: "Antonio Cárdenas", postCode: "25070" },
            { name: "Las Américas", postCode: "25080" },
            { name: "Villas de San Isidro", postCode: "25090" },
          ],
        },
        {
          name: "Torreón",
          cities: [
            { name: "Buenavista", postCode: "27000" },
            { name: "La Fuente", postCode: "27010" },
            { name: "Santa María", postCode: "27020" },
            { name: "Valle del Nazas", postCode: "27030" },
            { name: "Villas del Sol", postCode: "27040" },
            { name: "La Partida", postCode: "27050" },
            { name: "Residencial del Norte", postCode: "27060" },
            { name: "El Rubí", postCode: "27070" },
            { name: "Zaragoza", postCode: "27080" },
            { name: "La Merced", postCode: "27090" },
            { name: "San Isidro", postCode: "27100" },
          ],
        },
        {
          name: "Monclova",
          cities: [
            { name: "Villa Florida", postCode: "25700" },
            { name: "Tecnológico", postCode: "25710" },
            { name: "Fovissste", postCode: "25720" },
            { name: "Lázaro Cárdenas", postCode: "25730" },
            { name: "Morelos", postCode: "25740" },
            { name: "Obrera", postCode: "25750" },
            { name: "2 de Abril", postCode: "25760" },
            { name: "La Joya", postCode: "25770" },
          ],
        },
        {
          name: "Piedras Negras",
          cities: [
            { name: "Guadalupe", postCode: "26000" },
            { name: "El Sol", postCode: "26010" },
            { name: "Las Palmas", postCode: "26020" },
            { name: "San Juan", postCode: "26030" },
            { name: "Madero", postCode: "26040" },
            { name: "Zaragoza", postCode: "26050" },
            { name: "El Cortijo", postCode: "26060" },
            { name: "Estación Hermanas", postCode: "26070" },
            { name: "La Pradera", postCode: "26080" },
            { name: "Santa Cruz", postCode: "26090" },
            { name: "Ejido Nuevo", postCode: "26100" },
          ],
        },
        {
          name: "Sabinas",
          cities: [
            { name: "La Ponderosa", postCode: "27300" },
            { name: "El Rastro", postCode: "27310" },
            { name: "Loma Bonita", postCode: "27320" },
            { name: "La Laguna", postCode: "27330" },
            { name: "San José del Álamo", postCode: "27340" },
            { name: "Los Remedios", postCode: "27350" },
            { name: "El Cedro", postCode: "27360" },
            { name: "Las Fuentes", postCode: "27370" },
            { name: "Santa Fe", postCode: "27380" },
            { name: "El Potrero", postCode: "27390" },
            { name: "Las Palmas", postCode: "27400" },
          ],
        },
        {
          name: "Ramos Arizpe",
          cities: [
            { name: "Hacienda de Guadalupe", postCode: "25900" },
            { name: "El Frijolillo", postCode: "25910" },
            { name: "El Bulevar", postCode: "25920" },
            { name: "Santa Rosa", postCode: "25930" },
            { name: "La Presa", postCode: "25940" },
            { name: "El Diamante", postCode: "25950" },
            { name: "El Roble", postCode: "25960" },
            { name: "Las Aves", postCode: "25970" },
            { name: "El Tepozán", postCode: "25980" },
          ],
        },
        {
          name: "Acuña",
          cities: [
            { name: "San Pedro", postCode: "26200" },
            { name: "La Fortaleza", postCode: "26210" },
            { name: "El Prado", postCode: "26220" },
            { name: "El Carmen", postCode: "26230" },
            { name: "Las Palmas", postCode: "26240" },
            { name: "San Antonio", postCode: "26250" },
            { name: "Puente Internacional", postCode: "26260" },
            { name: "Rancho Grande", postCode: "26270" },
            { name: "El Saucillo", postCode: "26280" },
          ],
        },
      ],
    },
    {
      name: "Colima",
      towns: [
        {
          name: "Colima",
          cities: [
            { name: "Centro", postCode: "28000" },
            { name: "La Higuera", postCode: "28010" },
            { name: "Villas San Sebastián", postCode: "28020" },
            { name: "Loma Bonita", postCode: "28030" },
            { name: "El Chical", postCode: "28040" },
            { name: "La Estancia", postCode: "28050" },
            { name: "La Villa", postCode: "28060" },
            { name: "Ciudad Universitaria", postCode: "28070" },
            { name: "La Cantera", postCode: "28080" },
            { name: "El Moralito", postCode: "28090" },
          ],
        },
        {
          name: "Manzanillo",
          cities: [
            { name: "El Trapiche", postCode: "28200" },
            { name: "Salagua", postCode: "28210" },
            { name: "Playa de Oro", postCode: "28220" },
            { name: "Miramar", postCode: "28230" },
            { name: "La Audiencia", postCode: "28240" },
            { name: "Las Brisas", postCode: "28250" },
            { name: "Las Palmas", postCode: "28260" },
          ],
        },
        {
          name: "Tecomán",
          cities: [
            { name: "El Centro", postCode: "28100" },
            { name: "Villa Izúcar", postCode: "28110" },
            { name: "La Soledad", postCode: "28120" },
            { name: "El Trapiche", postCode: "28130" },
            { name: "El Papalote", postCode: "28140" },
            { name: "Las Joyas", postCode: "28150" },
            { name: "La Punta", postCode: "28160" },
            { name: "Loma de Juárez", postCode: "28170" },
            { name: "El Tecomán", postCode: "28180" },
          ],
        },
        {
          name: "Armería",
          cities: [
            { name: "La Estación", postCode: "28900" },
            { name: "El Álamo", postCode: "28910" },
            { name: "Las Conchas", postCode: "28920" },
            { name: "La Punta de Mita", postCode: "28930" },
            { name: "El Ocotillo", postCode: "28940" },
          ],
        },
        {
          name: "Villa de Álvarez",
          cities: [
            { name: "Centro", postCode: "28950" },
            { name: "El Chanal", postCode: "28960" },
            { name: "Loma del Río", postCode: "28970" },
            { name: "Las Paredes", postCode: "28980" },
            { name: "Los Robles", postCode: "28990" },
            { name: "San Antonio", postCode: "28995" },
          ],
        },
      ],
    },
    {
      name: "Durango",
      towns: [
        {
          name: "Durango",
          cities: [
            { name: "Centro", postCode: "34000" },
            { name: "Villas del Sol", postCode: "34010" },
            { name: "Lomas del Valle", postCode: "34020" },
            { name: "Francisco Villa", postCode: "34030" },
            { name: "La Esperanza", postCode: "34040" },
            { name: "La Huerta", postCode: "34050" },
            { name: "El Refugio", postCode: "34060" },
            { name: "La Ponderosa", postCode: "34070" },
            { name: "Cañada de las Ranas", postCode: "34080" },
            { name: "El Sabinal", postCode: "34090" },
            { name: "La Fortaleza", postCode: "34100" },
            { name: "El Colorado", postCode: "34110" },
            { name: "La Magdalena", postCode: "34120" },
            { name: "Las Joyas", postCode: "34130" },
            { name: "San Miguel", postCode: "34140" },
            { name: "Lomas de San Juan", postCode: "34150" },
            { name: "Cerro de la Cruz", postCode: "34160" },
            { name: "La Palmita", postCode: "34170" },
            { name: "El Trapiche", postCode: "34180" },
            { name: "Los Cedros", postCode: "34190" },
            { name: "El Chorro", postCode: "34200" },
            { name: "El Peñón", postCode: "34210" },
            { name: "El Alamito", postCode: "34220" },
          ],
        },
        {
          name: "Gómez Palacio",
          cities: [
            { name: "Valle Verde", postCode: "35000" },
            { name: "La Lagunita", postCode: "35010" },
            { name: "Las Américas", postCode: "35020" },
            { name: "Villas del Carmen", postCode: "35030" },
            { name: "El Silencio", postCode: "35040" },
            { name: "El Triunfo", postCode: "35050" },
            { name: "Santa Rosa", postCode: "35060" },
            { name: "La Florida", postCode: "35070" },
            { name: "Estancia de los Muertos", postCode: "35080" },
            { name: "San Ignacio", postCode: "35090" },
          ],
        },
        {
          name: "Lerdo",
          cities: [
            { name: "La Campiña", postCode: "35090" },
            { name: "El Porvenir", postCode: "35100" },
            { name: "El Rosario", postCode: "35110" },
            { name: "Las Isabeles", postCode: "35120" },
            { name: "Francisco Villa", postCode: "35130" },
            { name: "San Sebastián", postCode: "35140" },
            { name: "Tierra Blanca", postCode: "35150" },
            { name: "Montebello", postCode: "35160" },
            { name: "La Casita", postCode: "35170" },
            { name: "Los Sauces", postCode: "35180" },
            { name: "La Estación", postCode: "35190" },
          ],
        },
        {
          name: "Pueblo Nuevo",
          cities: [
            { name: "La Joya", postCode: "34900" },
            { name: "Santa Fe", postCode: "34910" },
            { name: "La Peña", postCode: "34920" },
            { name: "San Antonio", postCode: "34930" },
            { name: "El Limón", postCode: "34940" },
            { name: "El Zapote", postCode: "34950" },
            { name: "El Portillo", postCode: "34960" },
            { name: "Los Lirios", postCode: "34970" },
            { name: "Las Palmas", postCode: "34980" },
            { name: "Rancho Nuevo", postCode: "34990" },
          ],
        },
      ],
    },
    {
      name: "Guanajuato",
      towns: [
        {
          name: "Guanajuato",
          cities: [
            { name: "Centro", postCode: "36000" },
            { name: "Lomas de la Santísima", postCode: "36010" },
            { name: "San Javier", postCode: "36020" },
            { name: "El Naranjo", postCode: "36030" },
            { name: "La Presa", postCode: "36040" },
            { name: "Los Altos", postCode: "36050" },
            { name: "San Sebastián", postCode: "36060" },
            { name: "San Roque", postCode: "36070" },
            { name: "Las Tunas", postCode: "36080" },
            { name: "San Juan de Dios", postCode: "36090" },
          ],
        },
        {
          name: "León",
          cities: [
            { name: "Valle del Sol", postCode: "37100" },
            { name: "Lomas del Campestre", postCode: "37110" },
            { name: "La Martinica", postCode: "37120" },
            { name: "Los Olivos", postCode: "37130" },
            { name: "Las Hilamas", postCode: "37140" },
            { name: "León Centro", postCode: "37150" },
            { name: "El Coecillo", postCode: "37160" },
            { name: "San Isidro", postCode: "37170" },
            { name: "La Florencia", postCode: "37180" },
            { name: "Los Álamos", postCode: "37190" },
            { name: "El Potrero", postCode: "37200" },
          ],
        },
        {
          name: "Irapuato",
          cities: [
            { name: "Santa Teresa", postCode: "36500" },
            { name: "La Presita", postCode: "36510" },
            { name: "El Ranchito", postCode: "36520" },
            { name: "Lomas de Irapuato", postCode: "36530" },
            { name: "12 de Diciembre", postCode: "36540" },
            { name: "Colonia Los Álamos", postCode: "36550" },
            { name: "La Tranca", postCode: "36560" },
            { name: "Las Cruces", postCode: "36570" },
          ],
        },
        {
          name: "Celaya",
          cities: [
            { name: "El Potrero", postCode: "38000" },
            { name: "La Central", postCode: "38010" },
            { name: "San Isidro", postCode: "38020" },
            { name: "El Carmen", postCode: "38030" },
            { name: "San Juan de los Jagueyes", postCode: "38040" },
            { name: "La Villita", postCode: "38050" },
            { name: "Colonia Santa Rosa", postCode: "38060" },
            { name: "Loma Linda", postCode: "38070" },
            { name: "San José de los Olivos", postCode: "38080" },
          ],
        },
        {
          name: "San Miguel de Allende",
          cities: [
            { name: "San Miguel de Allende Centro", postCode: "37700" },
            { name: "El Obraje", postCode: "37710" },
            { name: "Los Rodríguez", postCode: "37720" },
            { name: "La Estancia", postCode: "37730" },
            { name: "La Palma", postCode: "37740" },
            { name: "San Felipe Neri", postCode: "37750" },
            { name: "La Cañada", postCode: "37760" },
            { name: "Colonia Independencia", postCode: "37770" },
            { name: "San Antonio", postCode: "37780" },
          ],
        },
        {
          name: "Valle de Santiago",
          cities: [
            { name: "Valle de Santiago", postCode: "37900" },
            { name: "El Tejamanil", postCode: "37910" },
            { name: "El Salitrillo", postCode: "37920" },
            { name: "El Cero", postCode: "37930" },
            { name: "Rancho Viejo", postCode: "37940" },
          ],
        },
      ],
    },
    {
      name: "Hidalgo",
      towns: [
        {
          name: "Pachuca",
          cities: [
            { name: "Centro", postCode: "42000" },
            { name: "Colonia Santa Julia", postCode: "42010" },
            { name: "La Providencia", postCode: "42020" },
            { name: "San Antonio", postCode: "42030" },
            { name: "Magisterial", postCode: "42040" },
            { name: "Colonia Palmira", postCode: "42050" },
            { name: "San Francisco", postCode: "42060" },
            { name: "Lomas de Pachuca", postCode: "42070" },
            { name: "El Venado", postCode: "42080" },
            { name: "El Chacón", postCode: "42090" },
            { name: "Colonia San Luis", postCode: "42000" },
            { name: "El Carmen", postCode: "42010" },
            { name: "Los Nogales", postCode: "42020" },
            { name: "Los Olivos", postCode: "42030" },
            { name: "Los Pinos", postCode: "42040" },
          ],
        },
        {
          name: "Tizayuca",
          cities: [
            { name: "Centro", postCode: "43800" },
            { name: "Bosques de Tizayuca", postCode: "43810" },
            { name: "Las Flores", postCode: "43820" },
            { name: "El Cerrito", postCode: "43830" },
            { name: "El Dorado", postCode: "43840" },
            { name: "Santa Cruz", postCode: "43850" },
            { name: "El Huerto", postCode: "43860" },
            { name: "El Cazadero", postCode: "43870" },
            { name: "San Isidro", postCode: "43880" },
          ],
        },
        {
          name: "Tulancingo",
          cities: [
            { name: "Colonia Hidalgo", postCode: "43600" },
            { name: "San Juan", postCode: "43610" },
            { name: "El Pedregal", postCode: "43620" },
            { name: "La Providencia", postCode: "43630" },
            { name: "Lomas del Río", postCode: "43640" },
            { name: "El Cerro", postCode: "43650" },
            { name: "San Martín", postCode: "43660" },
            { name: "El Olivar", postCode: "43670" },
          ],
        },
        {
          name: "Tepeji del Río",
          cities: [
            { name: "Centro", postCode: "42800" },
            { name: "Santa Teresa", postCode: "42810" },
            { name: "El Fraccionamiento", postCode: "42820" },
            { name: "El Vergel", postCode: "42830" },
            { name: "Los Sauces", postCode: "42840" },
            { name: "El Tepehuaje", postCode: "42850" },
            { name: "El Manguito", postCode: "42860" },
          ],
        },
        {
          name: "Huejutla de Reyes",
          cities: [
            { name: "Huejutla", postCode: "43500" },
            { name: "El Naranjal", postCode: "43510" },
            { name: "El Paraiso", postCode: "43520" },
            { name: "El Rodeo", postCode: "43530" },
            { name: "La Loma", postCode: "43540" },
            { name: "La Esperanza", postCode: "43550" },
            { name: "Los Pinos", postCode: "43560" },
            { name: "San Felipe", postCode: "43570" },
            { name: "Santa Elena", postCode: "43580" },
          ],
        },
      ],
    },
    {
      name: "Jalisco",
      towns: [
        {
          name: "Guadalajara",
          cities: [
            { name: "Centro", postCode: "44100" },
            { name: "Lomas del Valle", postCode: "44110" },
            { name: "Colonia Moderna", postCode: "44120" },
            { name: "El Sauz", postCode: "44130" },
            { name: "Chapultepec", postCode: "44140" },
            { name: "Providencia", postCode: "44150" },
            { name: "La Minerva", postCode: "44160" },
            { name: "Mirador de la Cañada", postCode: "44170" },
            { name: "Tetlán", postCode: "44180" },
            { name: "Santa Tere", postCode: "44190" },
          ],
        },
        {
          name: "Zapopan",
          cities: [
            { name: "El Bajío", postCode: "45000" },
            { name: "Lomas del Country", postCode: "45010" },
            { name: "Puerta de Hierro", postCode: "45020" },
            { name: "Valle Real", postCode: "45030" },
            { name: "El Colli", postCode: "45040" },
            { name: "Colinas de San Javier", postCode: "45050" },
            { name: "El Mirador", postCode: "45060" },
            { name: "Zapopan Centro", postCode: "45070" },
            { name: "El Tesoro", postCode: "45080" },
            { name: "San Juan de Ocotán", postCode: "45090" },
          ],
        },
        {
          name: "Tlaquepaque",
          cities: [
            { name: "Centro", postCode: "45600" },
            { name: "San Pedro Tlaquepaque", postCode: "45610" },
            { name: "El Salto", postCode: "45620" },
            { name: "El Rosario", postCode: "45630" },
            { name: "El Refugio", postCode: "45640" },
            { name: "La Capilla", postCode: "45650" },
            { name: "Santa Anita", postCode: "45660" },
            { name: "Los Cajetes", postCode: "45670" },
          ],
        },
        {
          name: "Puerto Vallarta",
          cities: [
            { name: "Centro", postCode: "48300" },
            { name: "La Zona Romántica", postCode: "48310" },
            { name: "El Centro", postCode: "48320" },
            { name: "Olas Altas", postCode: "48330" },
            { name: "Las Glorias", postCode: "48340" },
            { name: "Marina Vallarta", postCode: "48350" },
            { name: "Versalles", postCode: "48360" },
          ],
        },
        {
          name: "Tepatitlán",
          cities: [
            { name: "La Aurora", postCode: "47600" },
            { name: "El Calvario", postCode: "47610" },
            { name: "La Estación", postCode: "47620" },
            { name: "Santa Isabel", postCode: "47630" },
            { name: "El Rosario", postCode: "47640" },
            { name: "San Francisco", postCode: "47650" },
            { name: "San José del Bajío", postCode: "47660" },
            { name: "El Capulín", postCode: "47670" },
            { name: "El Chiquihuite", postCode: "47680" },
            { name: "El Tepetate", postCode: "47690" },
          ],
        },
        {
          name: "Lagos de Moreno",
          cities: [
            { name: "San Andrés", postCode: "47400" },
            { name: "Los Altos", postCode: "47410" },
            { name: "La Joya", postCode: "47420" },
            { name: "Las Ánimas", postCode: "47430" },
            { name: "El Chante", postCode: "47440" },
            { name: "La Huerta", postCode: "47450" },
            { name: "El Realito", postCode: "47460" },
            { name: "El Zanjón", postCode: "47470" },
          ],
        },
        {
          name: "Teocaltiche",
          cities: [
            { name: "Centro", postCode: "49000" },
            { name: "El Mirador", postCode: "49010" },
            { name: "Las Conchas", postCode: "49020" },
            { name: "El Palmar", postCode: "49030" },
            { name: "Loma Bonita", postCode: "49040" },
          ],
        },
        {
          name: "Teocaltiche",
          cities: [
            { name: "Teocaltiche", postCode: "49300" },
            { name: "La Villita", postCode: "49310" },
            { name: "El Gato", postCode: "49320" },
            { name: "El Tule", postCode: "49330" },
            { name: "Los Sauces", postCode: "49340" },
            { name: "El Ocotillo", postCode: "49350" },
          ],
        },
      ],
    },
    {
      name: "México (Estado de México)",
      towns: [
        {
          name: "Toluca",
          cities: [
            { name: "Centro", postCode: "50000" },
            { name: "San Buenaventura", postCode: "50010" },
            { name: "Santa María Totoltepec", postCode: "50020" },
            { name: "El Calvario", postCode: "50030" },
            { name: "La Concepción", postCode: "50040" },
            { name: "El Cerrillo", postCode: "50050" },
            { name: "El Pirul", postCode: "50060" },
            { name: "El Naranjo", postCode: "50070" },
            { name: "Santa Fe", postCode: "50080" },
            { name: "San Lorenzo Tepaltitlán", postCode: "50090" },
          ],
        },
        {
          name: "Ecatepec",
          cities: [
            { name: "Valle de Ecatepec", postCode: "55000" },
            { name: "La Florida", postCode: "55010" },
            { name: "Valle de Aragón", postCode: "55020" },
            { name: "San Cristóbal", postCode: "55030" },
            { name: "Las Vegas", postCode: "55040" },
            { name: "El Chamizal", postCode: "55050" },
            { name: "El Molino", postCode: "55060" },
            { name: "San Juan", postCode: "55070" },
            { name: "Santa Clara", postCode: "55080" },
            { name: "San Isidro", postCode: "55090" },
          ],
        },
        {
          name: "Nezahualcóyotl",
          cities: [
            { name: "San Lázaro", postCode: "57000" },
            { name: "Benito Juárez", postCode: "57010" },
            { name: "La Perla", postCode: "57020" },
            { name: "Reforma", postCode: "57030" },
            { name: "Ecatepec Centro", postCode: "57040" },
            { name: "Las Águilas", postCode: "57050" },
            { name: "San Lázaro Cárdenas", postCode: "57060" },
            { name: "La Esperanza", postCode: "57070" },
            { name: "Ciudad Nezahualcóyotl", postCode: "57080" },
          ],
        },
        {
          name: "Naucalpan",
          cities: [
            { name: "Centro", postCode: "53000" },
            { name: "Satélite", postCode: "53010" },
            { name: "Lomas Verdes", postCode: "53020" },
            { name: "San Mateo", postCode: "53030" },
            { name: "La Cañada", postCode: "53040" },
            { name: "San Luis", postCode: "53050" },
            { name: "Colinas de San Mateo", postCode: "53060" },
            { name: "El Parque", postCode: "53070" },
            { name: "El Molinito", postCode: "53080" },
            { name: "San Francisco", postCode: "53090" },
          ],
        },
        {
          name: "Tlalnepantla",
          cities: [
            { name: "Centro", postCode: "54000" },
            { name: "San Andrés", postCode: "54010" },
            { name: "Lomas de San Agustín", postCode: "54020" },
            { name: "El Duende", postCode: "54030" },
            { name: "San Pablo", postCode: "54040" },
            { name: "Las Arboledas", postCode: "54050" },
            { name: "La Joya", postCode: "54060" },
            { name: "Bosques de Tlalnepantla", postCode: "54070" },
            { name: "Valle Dorado", postCode: "54080" },
            { name: "El Molino", postCode: "54090" },
          ],
        },
        {
          name: "Ixtapaluca",
          cities: [
            { name: "Centro", postCode: "56500" },
            { name: "El Peñón", postCode: "56510" },
            { name: "Los Héroes", postCode: "56520" },
            { name: "San Francisco", postCode: "56530" },
            { name: "El Dorado", postCode: "56540" },
          ],
        },
        {
          name: "Valle de Chalco",
          cities: [
            { name: "Valle de Chalco", postCode: "56600" },
            { name: "El Sol", postCode: "56610" },
            { name: "La Libertad", postCode: "56620" },
            { name: "El Crucero", postCode: "56630" },
            { name: "La Perla", postCode: "56640" },
          ],
        },
        {
          name: "Chimalhuacán",
          cities: [
            { name: "Centro", postCode: "56300" },
            { name: "San Agustín", postCode: "56310" },
            { name: "Santa María", postCode: "56320" },
            { name: "Las Fuentes", postCode: "56330" },
            { name: "El Molino", postCode: "56340" },
          ],
        },
        {
          name: "Iztapaluca",
          cities: [
            { name: "Iztapaluca", postCode: "56500" },
            { name: "Las Ánimas", postCode: "56510" },
            { name: "El Durazno", postCode: "56520" },
            { name: "Valle del Sol", postCode: "56530" },
          ],
        },
      ],
    },
    {
      name: "Michoacán",
      towns: [
        {
          name: "Morelia",
          cities: [
            { name: "Centro", postCode: "58000" },
            { name: "Independencia", postCode: "58010" },
            { name: "Vista Alegre", postCode: "58020" },
            { name: "El Lago", postCode: "58030" },
            { name: "Chapultepec", postCode: "58040" },
            { name: "Juárez", postCode: "58050" },
            { name: "Morelos", postCode: "58060" },
            { name: "La Loma", postCode: "58070" },
            { name: "Las Margaritas", postCode: "58080" },
            { name: "Prados Verdes", postCode: "58090" },
            { name: "La Mintzita", postCode: "58100" },
            { name: "La Encarnación", postCode: "58110" },
            { name: "El Arenal", postCode: "58120" },
            { name: "Los Álamos", postCode: "58130" },
            { name: "Las Ánimas", postCode: "58140" },
            { name: "San Juanito", postCode: "58150" },
            { name: "Las Mercedes", postCode: "58160" },
            { name: "Los Laureles", postCode: "58170" },
            { name: "El Zorrillo", postCode: "58180" },
            { name: "El Tepeyac", postCode: "58190" },
            { name: "San Francisco", postCode: "58200" },
            { name: "San José de los Reyes", postCode: "58210" },
          ],
        },
        {
          name: "Uruapan",
          cities: [
            { name: "La Mintzita", postCode: "60000" },
            { name: "El Capire", postCode: "60010" },
            { name: "El Chiflón", postCode: "60020" },
            { name: "Los Sabinos", postCode: "60030" },
            { name: "El Aguacate", postCode: "60040" },
            { name: "Valle Dorado", postCode: "60050" },
            { name: "La Puerta", postCode: "60060" },
            { name: "El Mirador", postCode: "60070" },
            { name: "La Pradera", postCode: "60080" },
            { name: "El Jardín", postCode: "60090" },
            { name: "Los Limones", postCode: "60100" },
            { name: "Santa Fe", postCode: "60110" },
            { name: "El Solaz", postCode: "60120" },
            { name: "El Encanto", postCode: "60130" },
            { name: "El Divisadero", postCode: "60140" },
            { name: "Cerro del Águila", postCode: "60150" },
          ],
        },
        {
          name: "Zamora",
          cities: [
            { name: "Centro", postCode: "60000" },
            { name: "San José del Valle", postCode: "60010" },
            { name: "La Floresta", postCode: "60020" },
            { name: "La Esperanza", postCode: "60030" },
            { name: "El Cortijo", postCode: "60040" },
            { name: "Valle Verde", postCode: "60050" },
            { name: "El Calvario", postCode: "60060" },
            { name: "San Juan", postCode: "60070" },
            { name: "El Paraíso", postCode: "60080" },
            { name: "El Centro", postCode: "60160" },
            { name: "Lomas de Zamora", postCode: "60170" },
            { name: "Colinas del Sol", postCode: "60180" },
            { name: "El Molino de Zamora", postCode: "60190" },
          ],
        },
        {
          name: "Lázaro Cárdenas",
          cities: [
            { name: "Centro", postCode: "60900" },
            { name: "Las Brisas", postCode: "60910" },
            { name: "El Faro", postCode: "60920" },
            { name: "La Playa", postCode: "60930" },
            { name: "San Juanito", postCode: "60940" },
            { name: "El Mirador", postCode: "60950" },
            { name: "El Progreso", postCode: "60960" },
          ],
        },
        {
          name: "Apatzingán",
          cities: [
            { name: "Centro", postCode: "60600" },
            { name: "Lomas del Río", postCode: "60610" },
            { name: "El Porvenir", postCode: "60620" },
            { name: "El Pedregal", postCode: "60630" },
            { name: "Valle del Sol", postCode: "60640" },
            { name: "San Vicente", postCode: "60650" },
            { name: "El Balsamar", postCode: "60660" },
            { name: "El Cedro", postCode: "60670" },
            { name: "Las Palmas", postCode: "60680" },
            { name: "San Pedro", postCode: "60690" },
          ],
        },
      ],
    },
    {
      name: "Morelos",
      towns: [
        {
          name: "Cuernavaca",
          cities: [
            { name: "Centro", postCode: "62000" },
            { name: "Lomas de la Selva", postCode: "62010" },
            { name: "Vista Hermosa", postCode: "62020" },
            { name: "Chapultepec", postCode: "62030" },
            { name: "La Pradera", postCode: "62040" },
            { name: "Las Palmas", postCode: "62050" },
            { name: "Alta Vista", postCode: "62060" },
            { name: "Acapantzingo", postCode: "62070" },
            { name: "Tres de Mayo", postCode: "62080" },
            { name: "Otilpan", postCode: "62090" },
          ],
        },
        {
          name: "Jiutepec",
          cities: [
            { name: "Tezontepec", postCode: "62500" },
            { name: "Civac", postCode: "62510" },
            { name: "Chamilpa", postCode: "62520" },
            { name: "Santa María Ahuacatitla", postCode: "62530" },
            { name: "El Pedregal", postCode: "62540" },
            { name: "Lomas de Jiutepec", postCode: "62550" },
            { name: "Morelos", postCode: "62560" },
            { name: "Ahuatepec", postCode: "62570" },
            { name: "San Gaspar", postCode: "62580" },
          ],
        },
        {
          name: "Cuautla",
          cities: [
            { name: "Centro", postCode: "62700" },
            { name: "El Paraíso", postCode: "62710" },
            { name: "Oaxtepec", postCode: "62720" },
            { name: "Tenextepango", postCode: "62730" },
            { name: "Atlacholoaya", postCode: "62740" },
            { name: "Cuautlixco", postCode: "62750" },
            { name: "Cocoyoc", postCode: "62760" },
            { name: "Tlayacapan", postCode: "62770" },
            { name: "Tehuixtla", postCode: "62780" },
            { name: "Xochicalco", postCode: "62790" },
          ],
        },
        {
          name: "Jojutla",
          cities: [
            { name: "El Salto", postCode: "62900" },
            { name: "Centro", postCode: "62910" },
            { name: "Tequesquitengo", postCode: "62920" },
            { name: "El Estanque", postCode: "62930" },
            { name: "La Nopalera", postCode: "62940" },
            { name: "Palo Seco", postCode: "62950" },
            { name: "Tlatenchi", postCode: "62960" },
            { name: "El Carrizal", postCode: "62970" },
            { name: "El Chante", postCode: "62980" },
          ],
        },
        {
          name: "Temixco",
          cities: [
            { name: "Centro", postCode: "62500" },
            { name: "Lomas de Temixco", postCode: "62510" },
            { name: "Las Granjas", postCode: "62520" },
            { name: "Teacalco", postCode: "62530" },
            { name: "El Capulín", postCode: "62540" },
            { name: "La Nopalera", postCode: "62550" },
            { name: "El Chichipilco", postCode: "62560" },
            { name: "La Flor de Jacarandas", postCode: "62570" },
            { name: "La Laguna", postCode: "62580" },
          ],
        },
        {
          name: "Tepoztlán",
          cities: [
            { name: "Centro", postCode: "62520" },
            { name: "El Calvario", postCode: "62530" },
            { name: "Santo Domingo", postCode: "62550" },
            { name: "El Cerrito", postCode: "62560" },
          ],
        },
      ],
    },
    {
      name: "Nayarit",
      towns: [
        {
          name: "Tepic",
          cities: [
            { name: "Centro", postCode: "63000" },
            { name: "Lomas Altas", postCode: "63010" },
            { name: "La Loma", postCode: "63020" },
            { name: "Vista Hermosa", postCode: "63030" },
            { name: "La Estancia", postCode: "63040" },
            { name: "Jardines del Valle", postCode: "63050" },
            { name: "Los Fresnos", postCode: "63060" },
            { name: "Los Sauces", postCode: "63070" },
            { name: "El Mirador", postCode: "63080" },
            { name: "San Juan", postCode: "63090" },
          ],
        },
        {
          name: "Xalisco",
          cities: [
            { name: "Centro", postCode: "63100" },
            { name: "El Tepeyac", postCode: "63110" },
            { name: "Los Angeles", postCode: "63120" },
            { name: "El Carmen", postCode: "63130" },
            { name: "Las Juntas", postCode: "63140" },
            { name: "Las Palmas", postCode: "63150" },
            { name: "El Edén", postCode: "63160" },
          ],
        },
        {
          name: "Bahía de Banderas",
          cities: [
            { name: "Valle de Banderas", postCode: "63736" },
            { name: "La Cruz", postCode: "63733" },
            { name: "Punta Mita", postCode: "63734" },
            { name: "Nuevo Vallarta", postCode: "63735" },
            { name: "Mezcales", postCode: "63737" },
          ],
        },
        {
          name: "Ixtlán del Río",
          cities: [
            { name: "Ixtlán", postCode: "63500" },
            { name: "Los Ángeles", postCode: "63510" },
            { name: "San Pedro", postCode: "63520" },
            { name: "El Zorrillo", postCode: "63530" },
            { name: "El Sabino", postCode: "63540" },
            { name: "El Cazadero", postCode: "63550" },
          ],
        },
        {
          name: "Compostela",
          cities: [
            { name: "La Pila", postCode: "63780" },
            { name: "San Juan", postCode: "63790" },
            { name: "Lo de Lomos", postCode: "63791" },
            { name: "Ahuacatlán", postCode: "63792" },
            { name: "Los Limones", postCode: "63793" },
            { name: "El Arenal", postCode: "63794" },
            { name: "Los Ayala", postCode: "63795" },
            { name: "El Chacal", postCode: "63796" },
            { name: "Las Canteras", postCode: "63797" },
            { name: "El Venado", postCode: "63798" },
          ],
        },
        {
          name: "Bahía de Banderas (El Tuito)",
          cities: [
            { name: "El Tuito", postCode: "63732" },
            { name: "El Capomo", postCode: "63733" },
            { name: "San Pancho", postCode: "63734" },
            { name: "El Naranjo", postCode: "63735" },
            { name: "La Loma", postCode: "63736" },
            { name: "Los Corralitos", postCode: "63737" },
            { name: "Rancho el Gato", postCode: "63738" },
            { name: "La Herradura", postCode: "63739" },
          ],
        },
      ],
    },
    {
      name: "Nuevo León",
      towns: [
        {
          name: "Monterrey",
          cities: [
            { name: "Centro", postCode: "64000" },
            { name: "San Pedro", postCode: "64010" },
            { name: "Valle Oriente", postCode: "64020" },
            { name: "Lomas del Río", postCode: "64030" },
            { name: "Nuevo Repueblo", postCode: "64040" },
            { name: "Santa María", postCode: "64050" },
            { name: "Cumbres", postCode: "64060" },
            { name: "Las Lomas", postCode: "64070" },
            { name: "Del Valle", postCode: "64080" },
            { name: "La Fe", postCode: "64090" },
            { name: "La Campana", postCode: "64100" },
            { name: "Monterreal", postCode: "64110" },
          ],
        },
        {
          name: "San Nicolás de los Garza",
          cities: [
            { name: "San Nicolás Centro", postCode: "66400" },
            { name: "Valle del Sol", postCode: "66410" },
            { name: "Fomerrey 2", postCode: "66420" },
            { name: "La Fe 2", postCode: "66430" },
            { name: "Los Pinos", postCode: "66440" },
            { name: "Valle de las Palmas", postCode: "66450" },
            { name: "Bosques de San Nicolás", postCode: "66460" },
            { name: "El Nogalar", postCode: "66470" },
          ],
        },
        {
          name: "Guadalupe",
          cities: [
            { name: "El Gran Santa Fe", postCode: "67100" },
            { name: "El Mezquital", postCode: "67110" },
            { name: "La Silla", postCode: "67120" },
            { name: "Valle de San Ángel", postCode: "67130" },
            { name: "Las Américas", postCode: "67140" },
            { name: "El Obispado", postCode: "67150" },
            { name: "Loma Larga", postCode: "67160" },
            { name: "Villa Las Puentes", postCode: "67170" },
          ],
        },
        {
          name: "San Pedro Garza García",
          cities: [
            { name: "San Jerónimo", postCode: "66200" },
            { name: "Valle Poniente", postCode: "66210" },
            { name: "Colinas de San Jerónimo", postCode: "66220" },
            { name: "Del Valle", postCode: "66230" },
            { name: "Valle del Campestre", postCode: "66240" },
            { name: "Residencial San Agustín", postCode: "66250" },
            { name: "Valle Real", postCode: "66260" },
            { name: "Santa Engracia", postCode: "66270" },
          ],
        },
        {
          name: "Escobedo",
          cities: [
            { name: "El Palmar", postCode: "66000" },
            { name: "Loma Bonita", postCode: "66010" },
            { name: "La Roca", postCode: "66020" },
            { name: "Colonia Valle Escondido", postCode: "66030" },
            { name: "Bosques de San Juan", postCode: "66040" },
            { name: "Los Ebanos", postCode: "66050" },
            { name: "La Libertad", postCode: "66060" },
            { name: "Misión de los Reyes", postCode: "66070" },
            { name: "La Chona", postCode: "66080" },
            { name: "Jardines de Anáhuac", postCode: "66090" },
          ],
        },
      ],
    },
    {
      name: "Oaxaca",
      towns: [
        {
          name: "Oaxaca de Juárez",
          cities: [
            { name: "Centro", postCode: "68000" },
            { name: "Jalatlaco", postCode: "68010" },
            { name: "Reforma", postCode: "68020" },
            { name: "Santa Lucia del Camino", postCode: "68030" },
            { name: "Exmarquesado", postCode: "68040" },
            { name: "Loma Bonita", postCode: "68050" },
            { name: "La Noria", postCode: "68060" },
            { name: "Xochimilco", postCode: "68070" },
            { name: "El Rosario", postCode: "68080" },
            { name: "San Felipe del Agua", postCode: "68090" },
            { name: "La Soledad", postCode: "68100" },
            { name: "Pueblo Nuevo", postCode: "68110" },
            { name: "Santa María Atzompa", postCode: "68120" },
            { name: "La Culebra", postCode: "68130" },
            { name: "Barrio de la Soledad", postCode: "68140" },
          ],
        },
        {
          name: "Salina Cruz",
          cities: [
            { name: "Centro", postCode: "70600" },
            { name: "San Pablo", postCode: "70610" },
            { name: "El Chacal", postCode: "70620" },
            { name: "El Zapotal", postCode: "70630" },
            { name: "Barrio de la Costa", postCode: "70640" },
            { name: "Las Palmas", postCode: "70650" },
            { name: "Boca del Río", postCode: "70660" },
            { name: "El Manguito", postCode: "70670" },
            { name: "La Esperanza", postCode: "70680" },
          ],
        },
        {
          name: "Juchitán de Zaragoza",
          cities: [
            { name: "Santa María Xadani", postCode: "70000" },
            { name: "San Juan Guichicovi", postCode: "70010" },
            { name: "Santa Cruz Tagolaba", postCode: "70020" },
            { name: "San Vicente", postCode: "70030" },
            { name: "San Pablo Huitzo", postCode: "70040" },
            { name: "Los Laureles", postCode: "70050" },
            { name: "Tehuantepec", postCode: "70060" },
            { name: "El Porvenir", postCode: "70070" },
          ],
        },
        {
          name: "Santa Cruz Xoxocotlán",
          cities: [
            { name: "Reforma", postCode: "71200" },
            { name: "Santa María", postCode: "71210" },
            { name: "Valle de Chalcatongo", postCode: "71220" },
            { name: "El Zapote", postCode: "71230" },
          ],
        },
        {
          name: "Miahuatlán de Porfirio Díaz",
          cities: [
            { name: "Santo Domingo Tehuantepec", postCode: "71000" },
            { name: "San Martín Mexicapam", postCode: "71010" },
            { name: "El Refugio", postCode: "71020" },
            { name: "Las Margaritas", postCode: "71030" },
            { name: "San Sebastián Xolalpa", postCode: "71040" },
            { name: "El Rosario", postCode: "71050" },
            { name: "La Esperanza", postCode: "71060" },
            { name: "San Pedro Mártir", postCode: "71070" },
            { name: "Santo Domingo Chihuitán", postCode: "71080" },
          ],
        },
      ],
    },
    {
      name: "Puebla",
      towns: [
        {
          name: "Puebla de Zaragoza",
          cities: [
            { name: "Centro", postCode: "72000" },
            { name: "Chulavista", postCode: "72010" },
            { name: "La Libertad", postCode: "72020" },
            { name: "Azteca", postCode: "72030" },
            { name: "Bosques de San Sebastián", postCode: "72040" },
            { name: "San José del Puente", postCode: "72050" },
            { name: "Los Sauces", postCode: "72060" },
            { name: "La Carcaña", postCode: "72070" },
            { name: "Lomas de Angelópolis", postCode: "72080" },
            { name: "San Baltazar Campeche", postCode: "72090" },
            { name: "Villa Frontera", postCode: "72100" },
            { name: "San Andrés Cholula", postCode: "72110" },
            { name: "San Pedro Cholula", postCode: "72120" },
            { name: "Xonaca", postCode: "72130" },
            { name: "Ignacio Zaragoza", postCode: "72140" },
            { name: "Santa María Xonacatlán", postCode: "72150" },
            { name: "El Mirador", postCode: "72160" },
            { name: "Barranca Honda", postCode: "72170" },
          ],
        },
        {
          name: "Tehuacán",
          cities: [
            { name: "San Pablo del Monte", postCode: "75700" },
            { name: "San Vicente Ferrer", postCode: "75710" },
            { name: "San Rafael", postCode: "75720" },
            { name: "La Noria", postCode: "75730" },
            { name: "Guadalupe Hidalgo", postCode: "75740" },
            { name: "El Arenal", postCode: "75750" },
            { name: "Las Delicias", postCode: "75760" },
            { name: "Tehuacán de las Palmas", postCode: "75770" },
            { name: "La Joyita", postCode: "75780" },
            { name: "La Magdalena", postCode: "75790" },
          ],
        },
        {
          name: "San Martín Texmelucan",
          cities: [
            { name: "San Martín Texmelucan", postCode: "74000" },
            { name: "El Tejar", postCode: "74010" },
            { name: "San Juan Tuxco", postCode: "74020" },
            { name: "El Palmar", postCode: "74030" },
            { name: "Las Palmas", postCode: "74040" },
            { name: "La Candelaria", postCode: "74050" },
          ],
        },
        {
          name: "Atlixco",
          cities: [
            { name: "Atlixco", postCode: "74200" },
            { name: "Santa María Acuexcomac", postCode: "74210" },
            { name: "San Pedro Yeloixtlahuaca", postCode: "74220" },
            { name: "San Juan Tlacotepec", postCode: "74230" },
            { name: "Santa María Coyomeapan", postCode: "74240" },
            { name: "San Francisco Acatepec", postCode: "74250" },
          ],
        },
        {
          name: "Huejotzingo",
          cities: [
            { name: "Huejotzingo", postCode: "74100" },
            { name: "Santa Catarina Tlachichilco", postCode: "74110" },
            { name: "San Felipe Teotlalcingo", postCode: "74120" },
            { name: "Santa María Tlachichilco", postCode: "74130" },
            { name: "La Concepción", postCode: "74140" },
            { name: "Tezuitlán", postCode: "74150" },
            { name: "Santa Cruz Tetela", postCode: "74160" },
            { name: "La Libertad", postCode: "74170" },
            { name: "Tlaxcalancingo", postCode: "74180" },
          ],
        },
      ],
    },
    {
      name: "Querétaro",
      towns: [
        {
          name: "Querétaro",
          cities: [
            { name: "Centro", postCode: "76000" },
            { name: "Juriquilla", postCode: "76100" },
            { name: "La Pradera", postCode: "76110" },
            { name: "El Pueblito", postCode: "76120" },
            { name: "Loma Bonita", postCode: "76130" },
            { name: "Milenio III", postCode: "76140" },
            { name: "Villas del Sol", postCode: "76150" },
            { name: "Tejeda", postCode: "76160" },
            { name: "San Pedrito Peñuelas", postCode: "76170" },
            { name: "Lomas de Querétaro", postCode: "76180" },
            { name: "El Campanario", postCode: "76190" },
            { name: "Colinas del Lago", postCode: "76200" },
            { name: "Villas del Parque", postCode: "76210" },
            { name: "Santa Fe", postCode: "76220" },
            { name: "El Refugio", postCode: "76230" },
          ],
        },
        {
          name: "San Juan del Río",
          cities: [
            { name: "San Juan del Río", postCode: "76800" },
            { name: "La Loma", postCode: "76810" },
            { name: "Villas del Río", postCode: "76820" },
          ],
        },
        {
          name: "El Marqués",
          cities: [
            { name: "El Marqués", postCode: "76230" },
            { name: "Paseo de la Reforma", postCode: "76240" },
            { name: "Fraccionamiento Real del Marqués", postCode: "76250" },
            { name: "La Solana", postCode: "76260" },
          ],
        },
        {
          name: "Corregidora",
          cities: [
            { name: "Corregidora", postCode: "76900" },
            { name: "El Cimatario", postCode: "76910" },
            { name: "San José el Alto", postCode: "76920" },
            { name: "Santa Rosa", postCode: "76930" },
            { name: "El Cerrito", postCode: "76940" },
          ],
        },
        {
          name: "Pedro Escobedo",
          cities: [
            { name: "Pedro Escobedo", postCode: "76950" },
            { name: "El Progreso", postCode: "76960" },
            { name: "La Trinidad", postCode: "76970" },
            { name: "La Palma", postCode: "76980" },
            { name: "San Isidro", postCode: "76990" },
          ],
        },
      ],
    },
    {
      name: "Quintana Roo",
      towns: [
        {
          name: "Chetumal",
          cities: [
            { name: "Centro", postCode: "77000" },
            { name: "Proterritorio", postCode: "77010" },
            { name: "Fuerza Aérea Mexicana", postCode: "77020" },
            { name: "Lázaro Cárdenas", postCode: "77030" },
            { name: "Santa Elena", postCode: "77040" },
            { name: "Vía Morelos", postCode: "77050" },
            { name: "5 de Abril", postCode: "77060" },
            { name: "Colonia del Bosque", postCode: "77070" },
            { name: "Villamar", postCode: "77080" },
            { name: "Residencial del Mar", postCode: "77090" },
          ],
        },
        {
          name: "Cancún",
          cities: [
            { name: "Centro", postCode: "77500" },
            { name: "Supermanzana 1", postCode: "77510" },
            { name: "Supermanzana 2", postCode: "77520" },
            { name: "Supermanzana 3", postCode: "77530" },
            { name: "Supermanzana 4", postCode: "77540" },
            { name: "Supermanzana 5", postCode: "77550" },
            { name: "Supermanzana 6", postCode: "77560" },
            { name: "Supermanzana 7", postCode: "77570" },
            { name: "Supermanzana 8", postCode: "77580" },
            { name: "Supermanzana 9", postCode: "77590" },
            { name: "Puerto Juárez", postCode: "77600" },
            { name: "Villas del Mar", postCode: "77610" },
            { name: "La Rasa", postCode: "77620" },
            { name: "Las Américas", postCode: "77630" },
          ],
        },
        {
          name: "Solidaridad",
          cities: [
            { name: "Playa del Carmen", postCode: "77710" },
            { name: "Playacar", postCode: "77712" },
            { name: "Colosio", postCode: "77720" },
            { name: "28 de Julio", postCode: "77730" },
            { name: "Ejido Playa del Carmen", postCode: "77740" },
          ],
        },
        {
          name: "Tulum",
          cities: [
            { name: "Tulum", postCode: "77780" },
            { name: "Aldea Zama", postCode: "77781" },
            { name: "La Veleta", postCode: "77782" },
            { name: "Akumal", postCode: "77783" },
            { name: "Francisco I. Madero", postCode: "77784" },
          ],
        },
        {
          name: "Cozumel",
          cities: [
            { name: "San Miguel", postCode: "77610" },
            { name: "30 de Abril", postCode: "77620" },
            { name: "Villas de las Palmas", postCode: "77630" },
            { name: "Colonia 10", postCode: "77640" },
            { name: "El Cedral", postCode: "77650" },
            { name: "San Gervasio", postCode: "77660" },
            { name: "Del Mar", postCode: "77670" },
            { name: "Adolfo López Mateos", postCode: "77680" },
            { name: "Francisco Villa", postCode: "77690" },
          ],
        },
        {
          name: "Isla Mujeres",
          cities: [
            { name: "Downtown Isla Mujeres", postCode: "77410" },
            { name: "Puerto Juárez", postCode: "77420" },
          ],
        },
      ],
    },
    {
      name: "San Luis Potosí",
      towns: [
        {
          name: "San Luis Potosí",
          cities: [
            { name: "Centro", postCode: "78000" },
            { name: "Villa de Pozos", postCode: "78010" },
            { name: "Tangamanga I", postCode: "78020" },
            { name: "Valle Dorado", postCode: "78030" },
            { name: "Lomas del Tecnológico", postCode: "78040" },
            { name: "Zona Universitaria", postCode: "78050" },
            { name: "La Loma", postCode: "78060" },
            { name: "Satélite", postCode: "78070" },
            { name: "La Virgen", postCode: "78080" },
            { name: "Huertas de la Virgen", postCode: "78090" },
            { name: "La Cañada", postCode: "78100" },
            { name: "Los Filtros", postCode: "78110" },
            { name: "San Felipe", postCode: "78120" },
            { name: "Ciudad Satélite", postCode: "78130" },
            { name: "El Palmar", postCode: "78140" },
            { name: "Los Olivos", postCode: "78150" },
            { name: "Las Palmas", postCode: "78160" },
          ],
        },
        {
          name: "Soledad de Graciano Sánchez",
          cities: [
            { name: "San Antonio", postCode: "78400" },
            { name: "San Luisito", postCode: "78410" },
            { name: "La Libertad", postCode: "78420" },
            { name: "La Mora", postCode: "78430" },
            { name: "Progreso", postCode: "78440" },
            { name: "San José del Barranco", postCode: "78450" },
            { name: "El Refugio", postCode: "78460" },
          ],
        },
        {
          name: "Matehuala",
          cities: [
            { name: "La Palma", postCode: "78700" },
            { name: "Centro", postCode: "78710" },
            { name: "Las Ánimas", postCode: "78720" },
            { name: "El Naranjo", postCode: "78730" },
            { name: "Ejido Matehuala", postCode: "78740" },
            { name: "Ejido Santa Rosa", postCode: "78750" },
          ],
        },
        {
          name: "Valles",
          cities: [
            { name: "Valle de San José", postCode: "79100" },
            { name: "Centro", postCode: "79110" },
            { name: "El Vergel", postCode: "79120" },
            { name: "Ejido La Pila", postCode: "79130" },
            { name: "Pueblo Nuevo", postCode: "79140" },
            { name: "San Nicolás", postCode: "79150" },
          ],
        },
        {
          name: "Rioverde",
          cities: [
            { name: "Ciudad Fernández", postCode: "79500" },
            { name: "San Juan del Río", postCode: "79510" },
            { name: "El Porvenir", postCode: "79520" },
            { name: "San Rafael", postCode: "79530" },
            { name: "Ejido Rioverde", postCode: "79540" },
          ],
        },
      ],
    },
    {
      name: "Sinaloa",
      towns: [
        {
          name: "Culiacán",
          cities: [
            { name: "Centro", postCode: "80000" },
            { name: "Lomas de Rodríquez", postCode: "80010" },
            { name: "El Valle", postCode: "80020" },
            { name: "Las Quintas", postCode: "80030" },
            { name: "Colinas del Sol", postCode: "80040" },
            { name: "Rincón de Urías", postCode: "80050" },
            { name: "Juntas de Humaya", postCode: "80060" },
            { name: "Burócratas", postCode: "80070" },
            { name: "Solidaridad", postCode: "80080" },
            { name: "Las Flores", postCode: "80090" },
            { name: "El Barrio de la Primavera", postCode: "80100" },
            { name: "Humaya", postCode: "80110" },
            { name: "Bosques de Humaya", postCode: "80120" },
            { name: "Pueblo Nuevo", postCode: "80130" },
          ],
        },
        {
          name: "Mazatlán",
          cities: [
            { name: "San Benito", postCode: "82000" },
            { name: "Centro", postCode: "82010" },
            { name: "Cerritos", postCode: "82020" },
            { name: "El Conchalito", postCode: "82030" },
            { name: "Olas Altas", postCode: "82040" },
            { name: "Playa Sur", postCode: "82050" },
            { name: "Marina Mazatlán", postCode: "82060" },
            { name: "Sábalo Country Club", postCode: "82070" },
            { name: "Lomas de Mazatlán", postCode: "82080" },
            { name: "Las Flores", postCode: "82090" },
            { name: "El Rosario", postCode: "82100" },
          ],
        },
        {
          name: "Los Mochis",
          cities: [
            { name: "Centro", postCode: "81200" },
            { name: "Villa de Ahome", postCode: "81210" },
            { name: "Benito Juárez", postCode: "81220" },
            { name: "Ejido 5 de Febrero", postCode: "81230" },
            { name: "Francisco Villa", postCode: "81240" },
            { name: "Los Ángeles", postCode: "81250" },
          ],
        },
        {
          name: "Guasave",
          cities: [
            { name: "Lázaro Cárdenas", postCode: "81100" },
            { name: "Centro", postCode: "81110" },
            { name: "San José del Castillo", postCode: "81120" },
            { name: "La Brecha", postCode: "81130" },
            { name: "El Diezmo", postCode: "81140" },
            { name: "Las Glorias", postCode: "81150" },
            { name: "El Tajito", postCode: "81160" },
            { name: "Estación Dimas", postCode: "81170" },
            { name: "La Loma", postCode: "81180" },
            { name: "La Palma", postCode: "81190" },
          ],
        },
      ],
    },
    {
      name: "Sonora",
      towns: [
        {
          name: "Hermosillo",
          cities: [
            { name: "Centro", postCode: "83000" },
            { name: "Solidaridad", postCode: "83010" },
            { name: "Villa Bonita", postCode: "83020" },
            { name: "Lomas del Pitic", postCode: "83030" },
            { name: "El Sahuaro", postCode: "83040" },
            { name: "Los Arcos", postCode: "83050" },
            { name: "San Benito", postCode: "83060" },
            { name: "Las Minitas", postCode: "83070" },
            { name: "Villas del Real", postCode: "83080" },
            { name: "El Jacalito", postCode: "83090" },
            { name: "Los Jardines", postCode: "83100" },
          ],
        },
        {
          name: "Nogales",
          cities: [
            { name: "Los Ángeles", postCode: "84000" },
            { name: "Centro", postCode: "84010" },
            { name: "Lomas de Nogales", postCode: "84020" },
            { name: "La Mesa", postCode: "84030" },
            { name: "El Ranchito", postCode: "84040" },
            { name: "Ejido Sonora", postCode: "84050" },
            { name: "San José de los Nogales", postCode: "84060" },
          ],
        },
        {
          name: "Ciudad Obregón",
          cities: [
            { name: "Buenos Aires", postCode: "85000" },
            { name: "Centro", postCode: "85010" },
            { name: "Villa Bonita", postCode: "85020" },
            { name: "Colonia 5 de Febrero", postCode: "85030" },
            { name: "Campestre", postCode: "85040" },
            { name: "La Huerta", postCode: "85050" },
            { name: "Pueblo Yaqui", postCode: "85060" },
          ],
        },
        {
          name: "San Luis Río Colorado",
          cities: [
            { name: "Estadio", postCode: "83400" },
            { name: "Centro", postCode: "83410" },
            { name: "El Golfo", postCode: "83420" },
            { name: "Las Palmas", postCode: "83430" },
            { name: "Sonora Norte", postCode: "83440" },
            { name: "Del Río", postCode: "83450" },
          ],
        },
        {
          name: "Cajeme",
          cities: [
            { name: "Cajeme", postCode: "85100" },
            { name: "Centro", postCode: "85110" },
            { name: "Valle Bonito", postCode: "85120" },
            { name: "Villa California", postCode: "85130" },
            { name: "Ejido Yavaros", postCode: "85140" },
            { name: "Del Bosque", postCode: "85150" },
            { name: "Pueblo Nuevo", postCode: "85160" },
            { name: "Los Angeles", postCode: "85170" },
            { name: "La Loma", postCode: "85180" },
          ],
        },
      ],
    },
    {
      name: "Tabasco",
      towns: [
        {
          name: "Villahermosa",
          cities: [
            { name: "Centro", postCode: "86000" },
            { name: "Tamulté de las Sabanas", postCode: "86010" },
            { name: "Gaviotas Norte", postCode: "86020" },
            { name: "Gaviotas Sur", postCode: "86030" },
            { name: "Casa Blanca", postCode: "86040" },
            { name: "Plaza de la Paz", postCode: "86050" },
            { name: "La Manga", postCode: "86060" },
            { name: "Lomas de la Selva", postCode: "86070" },
            { name: "Las Torres", postCode: "86080" },
            { name: "Bosques de Saloya", postCode: "86090" },
            { name: "Fraccionamiento Paraíso", postCode: "86100" },
          ],
        },
        {
          name: "Cárdenas",
          cities: [
            { name: "José María Pino Suárez", postCode: "86500" },
            { name: "Centro", postCode: "86510" },
            { name: "Villa Ocuiltzapotlán", postCode: "86520" },
            { name: "20 de Noviembre", postCode: "86530" },
            { name: "Francisco Villa", postCode: "86540" },
            { name: "Lázaro Cárdenas", postCode: "86550" },
          ],
        },
        {
          name: "Comalcalco",
          cities: [
            { name: "El Manguito", postCode: "86600" },
            { name: "Centro", postCode: "86610" },
            { name: "El Chinal", postCode: "86620" },
            { name: "Fraccionamiento Primero de Mayo", postCode: "86630" },
            { name: "Las Delicias", postCode: "86640" },
          ],
        },
        {
          name: "Cunduacán",
          cities: [
            { name: "La Libertad", postCode: "86800" },
            { name: "Centro", postCode: "86810" },
            { name: "Benito Juárez", postCode: "86820" },
            { name: "Nicolás Bravo", postCode: "86830" },
            { name: "27 de Febrero", postCode: "86840" },
          ],
        },
        {
          name: "Jalpa de Méndez",
          cities: [
            { name: "Las Pozas", postCode: "86150" },
            { name: "Centro", postCode: "86160" },
            { name: "El Triunfo", postCode: "86170" },
            { name: "5 de Febrero", postCode: "86180" },
            { name: "La Chontalpa", postCode: "86190" },
            { name: "Pueblo Nuevo", postCode: "86200" },
          ],
        },
      ],
    },
    {
      name: "Tamaulipas",
      towns: [
        {
          name: "Ciudad Victoria",
          cities: [
            { name: "Centro", postCode: "87000" },
            { name: "Las Palmas", postCode: "87010" },
            { name: "Solidaridad", postCode: "87020" },
            { name: "Lomas de San Juan", postCode: "87030" },
            { name: "Valle Hermoso", postCode: "87040" },
            { name: "FOVISSSTE", postCode: "87050" },
            { name: "La Cima", postCode: "87060" },
            { name: "El Tecolote", postCode: "87070" },
            { name: "La Libertad", postCode: "87080" },
          ],
        },
        {
          name: "Reynosa",
          cities: [
            { name: "Zona Centro", postCode: "88600" },
            { name: "Las Fuentes", postCode: "88610" },
            { name: "Villa Florida", postCode: "88620" },
            { name: "El Olmo", postCode: "88630" },
            { name: "San José", postCode: "88640" },
            { name: "Longoria", postCode: "88650" },
            { name: "El Chamizal", postCode: "88660" },
            { name: "Las Torres", postCode: "88670" },
            { name: "El Jobal", postCode: "88680" },
          ],
        },
        {
          name: "Matamoros",
          cities: [
            { name: "Centro", postCode: "87400" },
            { name: "Las Brisas", postCode: "87410" },
            { name: "El Progreso", postCode: "87420" },
            { name: "Villa Hermosa", postCode: "87430" },
            { name: "El Mezquital", postCode: "87440" },
            { name: "López Mateos", postCode: "87450" },
            { name: "El Mirador", postCode: "87460" },
            { name: "Las Palmas", postCode: "87470" },
          ],
        },
        {
          name: "Tampico",
          cities: [
            { name: "Centro", postCode: "89000" },
            { name: "Jardín 20 de Noviembre", postCode: "89010" },
            { name: "Altamira", postCode: "89020" },
            { name: "Las Brisas", postCode: "89030" },
            { name: "Villas del Mar", postCode: "89040" },
            { name: "El Solito", postCode: "89050" },
            { name: "Loma Alta", postCode: "89060" },
            { name: "El Chairel", postCode: "89070" },
            { name: "San Luisito", postCode: "89080" },
          ],
        },
        {
          name: "Mante",
          cities: [
            { name: "Centro", postCode: "89700" },
            { name: "Lomas de Mante", postCode: "89710" },
            { name: "El Taray", postCode: "89720" },
            { name: "Valle Hermoso", postCode: "89730" },
            { name: "FOVISSSTE", postCode: "89740" },
            { name: "Las Villas", postCode: "89750" },
            { name: "Benito Juárez", postCode: "89760" },
          ],
        },
      ],
    },
    {
      name: "Tlaxcala",
      towns: [
        {
          name: "Tlaxcala",
          cities: [
            { name: "Centro", postCode: "90000" },
            { name: "Santa María", postCode: "90010" },
            { name: "Ocotlán", postCode: "90020" },
            { name: "El Sabinal", postCode: "90030" },
            { name: "La Loma", postCode: "90040" },
            { name: "San Martín", postCode: "90050" },
            { name: "La Magdalena", postCode: "90060" },
            { name: "San Juan", postCode: "90070" },
            { name: "Antonio Carvajal", postCode: "90080" },
          ],
        },
        {
          name: "Apizaco",
          cities: [
            { name: "El Carmen", postCode: "90300" },
            { name: "El Rosario", postCode: "90310" },
            { name: "Centro", postCode: "90320" },
            { name: "Los Ángeles", postCode: "90330" },
            { name: "Santa Cruz", postCode: "90340" },
            { name: "Rancho Las Ánimas", postCode: "90350" },
            { name: "Xalostoc", postCode: "90360" },
            { name: "El Milagro", postCode: "90370" },
            { name: "Reforma", postCode: "90380" },
            { name: "San Felipe", postCode: "90390" },
          ],
        },
        {
          name: "Chiautempan",
          cities: [
            { name: "Santa Bárbara", postCode: "90800" },
            { name: "Centro", postCode: "90810" },
            { name: "La Providencia", postCode: "90820" },
            { name: "San José", postCode: "90830" },
            { name: "Las Huertas", postCode: "90840" },
            { name: "La Gloria", postCode: "90850" },
            { name: "Xochimilco", postCode: "90860" },
          ],
        },
        {
          name: "Zitlaltepec",
          cities: [
            { name: "San Juan", postCode: "90900" },
            { name: "El Sol", postCode: "90910" },
            { name: "La Malinche", postCode: "90920" },
            { name: "La Joya", postCode: "90930" },
            { name: "El Tepetzala", postCode: "90940" },
            { name: "El Rosario", postCode: "90950" },
            { name: "La Magdalena", postCode: "90960" },
            { name: "Las Palmas", postCode: "90970" },
            { name: "Tepetlaoxtoc", postCode: "90980" },
          ],
        },
      ],
    },
    {
      name: "Veracruz",
      towns: [
        {
          name: "Xalapa",
          cities: [
            { name: "Centro", postCode: "91000" },
            { name: "Las Ánimas", postCode: "91010" },
            { name: "Lomas de Chapultepec", postCode: "91020" },
            { name: "Paraíso", postCode: "91030" },
            { name: "El Castillo", postCode: "91040" },
            { name: "El Mirador", postCode: "91050" },
            { name: "21 de Abril", postCode: "91060" },
            { name: "Héroes de Nacozari", postCode: "91070" },
          ],
        },
        {
          name: "Veracruz Centro",
          cities: [
            { name: "Las Palmas", postCode: "91710" },
            { name: "Playa de Hornos", postCode: "91720" },
            { name: "Adolfo López Mateos", postCode: "91730" },
            { name: "16 de Septiembre", postCode: "91740" },
            { name: "Lomas de Río Medio", postCode: "91750" },
            { name: "Villa Rica", postCode: "91760" },
            { name: "El Coyol", postCode: "91770" },
          ],
        },
        {
          name: "Coatzacoalcos",
          cities: [
            { name: "Centro", postCode: "96400" },
            { name: "Santa Martha", postCode: "96410" },
            { name: "Olmeca", postCode: "96420" },
            { name: "18 de Marzo", postCode: "96430" },
            { name: "Benito Juárez", postCode: "96440" },
            { name: "Lomas de Barrillas", postCode: "96450" },
            { name: "Villa Independencia", postCode: "96460" },
            { name: "El Tesoro", postCode: "96470" },
          ],
        },
        {
          name: "Minatitlán",
          cities: [
            { name: "Benito Juárez", postCode: "96700" },
            { name: "Centro", postCode: "96710" },
            { name: "Las Lomas", postCode: "96720" },
            { name: "Fovissste", postCode: "96730" },
            { name: "5 de Febrero", postCode: "96740" },
            { name: "Santa Teresa", postCode: "96750" },
          ],
        },
        {
          name: "Córdoba",
          cities: [
            { name: "Los Mangos", postCode: "94500" },
            { name: "Centro", postCode: "94510" },
            { name: "La Cruz", postCode: "94520" },
            { name: "San José", postCode: "94530" },
            { name: "La Gloria", postCode: "94540" },
            { name: "Nuevo Córdoba", postCode: "94550" },
            { name: "Las Palmas", postCode: "94560" },
            { name: "Santa Fe", postCode: "94570" },
          ],
        },
      ],
    },
    {
      name: "Yucatán",
      towns: [
        {
          name: "Mérida",
          cities: [
            { name: "Centro", postCode: "97000" },
            { name: "Santiago", postCode: "97010" },
            { name: "Itzimná", postCode: "97020" },
            { name: "México", postCode: "97030" },
            { name: "Altabrisa", postCode: "97040" },
            { name: "Cordemex", postCode: "97050" },
            { name: "El Pilar", postCode: "97060" },
            { name: "Santa Ana", postCode: "97070" },
            { name: "Xoclán", postCode: "97080" },
            { name: "Benito Juárez", postCode: "97090" },
            { name: "San Sebastián", postCode: "97100" },
            { name: "Chuburná", postCode: "97110" },
            { name: "Parque de las Américas", postCode: "97120" },
            { name: "Emiliano Zapata", postCode: "97130" },
            { name: "Francisco de Montejo", postCode: "97140" },
          ],
        },
        {
          name: "Valladolid",
          cities: [
            { name: "Centro", postCode: "97780" },
            { name: "Santa Lucía", postCode: "97790" },
            { name: "San Juan", postCode: "97800" },
            { name: "San Antonio", postCode: "97810" },
            { name: "San Bernardo", postCode: "97820" },
            { name: "La Candelaria", postCode: "97830" },
            { name: "Santa Rosa", postCode: "97840" },
            { name: "El Ideal", postCode: "97850" },
            { name: "Los Pinos", postCode: "97860" },
          ],
        },
        {
          name: "Tizimín",
          cities: [
            { name: "Centro", postCode: "97700" },
            { name: "San Miguel", postCode: "97710" },
            { name: "San Juan", postCode: "97720" },
            { name: "Santa Rita", postCode: "97730" },
            { name: "La Ceiba", postCode: "97740" },
            { name: "El Roble", postCode: "97750" },
            { name: "El Mangal", postCode: "97760" },
          ],
        },
        {
          name: "Progreso",
          cities: [
            { name: "Centro", postCode: "97320" },
            { name: "Las Fuentes", postCode: "97330" },
            { name: "El Litoral", postCode: "97340" },
            { name: "La Playa", postCode: "97350" },
            { name: "Fovissste", postCode: "97360" },
            { name: "Las Palmas", postCode: "97370" },
            { name: "Costa Azul", postCode: "97380" },
          ],
        },
      ],
    },
    {
      name: "Zacatecas",
      towns: [
        {
          name: "Zacatecas",
          cities: [
            { name: "Centro", postCode: "98000" },
            { name: "Lomas de la Virgen", postCode: "98010" },
            { name: "San José de la Luz", postCode: "98020" },
            { name: "El Orito", postCode: "98030" },
            { name: "La Comarca", postCode: "98040" },
            { name: "Fovissste", postCode: "98050" },
            { name: "Tres Cruces", postCode: "98060" },
            { name: "Colinas del Padre", postCode: "98070" },
            { name: "La Pimienta", postCode: "98080" },
            { name: "Villas de Guadalupe", postCode: "98090" },
            { name: "Del Sol", postCode: "98100" },
            { name: "Buenavista", postCode: "98110" },
            { name: "El Monte", postCode: "98120" },
          ],
        },
        {
          name: "Guadalupe",
          cities: [
            { name: "San Ramón", postCode: "98700" },
            { name: "Las Palmas", postCode: "98710" },
            { name: "La Fe", postCode: "98720" },
            { name: "San Isidro", postCode: "98730" },
            { name: "Lomas del Real", postCode: "98740" },
            { name: "Fovissste", postCode: "98750" },
            { name: "Nuevo México", postCode: "98760" },
          ],
        },
        {
          name: "Jerez",
          cities: [
            { name: "Centro", postCode: "99300" },
            { name: "San Juan de los Ahorcados", postCode: "99310" },
            { name: "El Zapote", postCode: "99320" },
            { name: "El Alamillo", postCode: "99330" },
            { name: "La Estación", postCode: "99340" },
            { name: "El Cortijo", postCode: "99350" },
            { name: "El Bajío", postCode: "99360" },
          ],
        },
        {
          name: "Fresnillo",
          cities: [
            { name: "Centro", postCode: "99000" },
            { name: "Fovissste", postCode: "99010" },
            { name: "Las Palmas", postCode: "99020" },
            { name: "San Francisco", postCode: "99030" },
            { name: "El Refugio", postCode: "99040" },
            { name: "La Estancia", postCode: "99050" },
            { name: "La Soledad", postCode: "99060" },
          ],
        },
        {
          name: "Sombrerete",
          cities: [
            { name: "Centro", postCode: "99380" },
            { name: "El Mineral", postCode: "99390" },
            { name: "La Puerta", postCode: "99400" },
            { name: "La Palmita", postCode: "99410" },
            { name: "El Cardonal", postCode: "99420" },
          ],
        },
      ],
    },
  ],
};

const SubmitModal = ({ show, onHide, isLoading }) => {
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
        {isLoading ? (
          <div className={cx("loading")}>
            <CircularProgress />
          </div>
        ) : (
          <>
            <span className={cx("modal-icon-wrapper")}>
              <FaCheckCircle className={cx("modal-icon")} />
            </span>
            <span className={cx("modal-content")}>
              Gracias por informar una presunta infracción al Código
              Internacional y a la LEY GENERAL DE LA ALIMENTACIÓN ADECUADA Y
              SOSTENIBLE. Su participación en el monitoreo es extremadamente
              importante para proteger la alimentación de lactantes y niños
              pequeños de la comercialización no ética. Su informe será revisado
              por el personal pertinente para confirmarlo. Una vez que se
              confirme la infracción, se publicará en el sitio web. Tenga
              paciencia ya que este proceso llevará tiempo debido a los recursos
              limitados.
            </span>
            <button className={cx("modal-close-btn")} onClick={onHide}>
              Cerrar
            </button>
          </>
        )}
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
        className={cx("modal-popup-container", show ? "slide-in" : "slide-out")}
        onClick={(e) => e.stopPropagation()}
      >
        <span className={cx("modal-content")}>
          Sus datos personales, como su nombre y datos de contacto, se
          mantendrán confidenciales y no se compartirán con terceros.
          Recopilamos dicha información en caso de que sea necesario realizar
          alguna consulta o aclaración adicional
        </span>
      </div>
    </div>
  );
};

const JotForm = () => {
  const [startDate, setStartDate] = useState(new Date());
  const [fileUpload, setFileUpload] = useState([]);
  const [urlUpload, setUrlUpload] = useState("");
  const [fullName, setFullName] = useState("");
  const [houseNumber, setHouseNumber] = useState("");
  const [city, setCity] = useState("");
  const [town, setTown] = useState("");
  const [state, setState] = useState("");
  const [postCode, setPostCode] = useState("");
  const [country, setCountry] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [violation, setViolation] = useState("");
  const [productCovered, setProductCovered] = useState("");
  const [company, setCompany] = useState("");
  const [brand, setBrand] = useState("");
  const [location, setLocation] = useState("");
  const [locationViolation, setLocationViolation] = useState("");
  const [description, setDescription] = useState("");

  const [showSubmit, setShowSubmit] = useState(false);
  const [showPopup, setShowPopup] = useState(false);


  const [previewUrls, setPreviewUrls] = useState([]);


  const dispatch = useDispatch();

  const fileInputRef = useRef(null);

  const handleChangeInputFileImage = (e) => {
    const files = Array.from(e.target.files ?? []);
    const urls = files.map((file) => URL.createObjectURL(file));
    setPreviewUrls(urls);
    setFileUpload([
      ...fileUpload,
      ...Array.from(e.target.files),
    ])
  };
  const { isLoadingSubmitJotForm } = useSelector((state) => state.app);

  const handleChangeLocation = (option) => {
    setLocation({
      name: option,
      additionalInfo: "",
    });
  };

  const handleChangeLocationAdditional = (e) => {
    setLocation((prev) => ({
      ...prev,
      additionalInfo: e.target.value,
    }));
  };

  const handleChangeProduct = (option) => {
    setProductCovered({
      name: option,
      additionalInfo: "",
    });
  };

  const handleChangeProductAdditional = (e) => {
    setProductCovered((prev) => ({
      ...prev,
      additionalInfo: e.target.value,
    }));
  };

  const handleChangeViolation = (option) => {
    setViolation({
      name: option,
      additionalInfo: "",
    });
  };

  const handleChangeViolationAdditional = (e) => {
    setViolation((prev) => ({
      ...prev,
      additionalInfo: e.target.value,
    }));
  };

  const handleDecriptionChange = (e) => {
    setDescription(e.target.value);
  };

  const handleSubmit = async () => {
    const formData = {};
    formData.fullName = fullName;
    formData.address = `${houseNumber}, ${town}, ${city}, ${state}, ${postCode}, ${country}`;
    formData.url = urlUpload;
    formData.image = fileUpload;
    formData.email = email;
    formData.phone = phone;
    formData.violation = violation;
    formData.brand = brand;
    formData.company = company;
    formData.productCovered = productCovered;
    formData.location = location;
    formData.locationViolation = locationViolation;
    formData.date = startDate;
    formData.city = city;
    formData.state = state;
    formData.town = town;
    formData.houseNumber = houseNumber;
    formData.postCode = postCode;
    formData.description = description;

    try {
      dispatch(submitJotForm(formData));
      setFullName("");
      setHouseNumber("");
      setCity("");
      setState("");
      setCountry("");
      setCompany("");
      setBrand("");
      setUrlUpload("");
      setFileUpload([]);
      setEmail("");
      setPhone("");
      setDescription("");
      setLocationViolation("");
      setDate(new Date());
    } catch (err) {
      console.error("Error in submission:", err);
    }
  };

  useEffect(() => {
    if (isLoadingSubmitJotForm) {
      setShowSubmit(true);
    }
  }, [isLoadingSubmitJotForm]);

  const [states, setStates] = useState([]);
  const [stateFilter, setStateFilter] = useState("");
  const [towns, setTowns] = useState([]);
  const [itemTown, setItemTown] = useState({});
  const [townFilter, setTownFilter] = useState("");
  const [cities, setCities] = useState([]);
  const [itemCity, setItemCity] = useState({});
  const [cityFilter, setCityFilter] = useState("");

  const countries = ["Mexico"];

  const handleSelectCountry = (data) => {
    setCountry(data);
    setStates([...dataAddress.states.map((item) => item.name), "Otros"]);
  };

  const handleSelectState = (data) => {
    if (data !== "Otros") {
      const itemStateFilter = dataAddress.states.filter(
        (item) => item.name === data
      )[0];
      setItemTown(itemStateFilter.towns);
      setTowns([...itemStateFilter.towns.map((item) => item.name), "Otros"]);
      setState(data);
      setStateFilter(data);
    } else {
      setStateFilter(data);
    }
  };

  const handleSelectTown = (data) => {
    if (data !== "Otros") {
      setTown(data);
      setTownFilter(data);
      const itemCityFilter = itemTown.filter((item) => item.name === data)[0]
        .cities;
      console.log(itemCityFilter);
      setItemCity(itemCityFilter);
      setCities([...itemCityFilter.map((item) => item.name), "Otros"]);
    } else {
      setTownFilter(data);
    }
  };

  const handleSelectCity = (data) => {
    if (data !== "Otros") {
      setCity(data);
      setCityFilter(data);
      const itemResult = itemCity.filter((item) => item.name === data)[0];
    } else {
      setCityFilter(data);
    }
  };

  const companiesArray = companies.map((item) => item.name);
  const [brandsFilter, setBrandsFilter] = useState([]);

  const handleChangeCompany = (data) => {
    setCompany({
      name: data,
      additionalInfo: "",
    });
    const itemBrandsFilter = companies.filter((item) => item.name === data)[0];
    setBrandsFilter(itemBrandsFilter.brands);
    setBrand({
      name: data,
      additionalInfo: "",
    });
  };

  const handleChangeCompanyAdditional = (e) => {
    setCompany((prev) => ({
      ...prev,
      additionalInfo: e.target.value,
    }));
  };

  const handleChangeBrand = (data) => {
    setBrand({
      name: data,
      additionalInfo: "",
    });
  };

  const handleChangeBrandAdditional = (e) => {
    setBrand((prev) => ({
      ...prev,
      additionalInfo: e.target.value,
    }));
  };

  const isStateCustom = stateFilter === "Otros";
  const isTownCustom = isStateCustom || townFilter === "Otros";
  const isCityCustom = isTownCustom || cityFilter === "Otros";

  const { t } = useTranslation();
  const days = ["Do", "Lu", "Ma", "Mi", "Ju", "Vi", "Sa"];

  const months = [
    "Ene",
    "Feb",
    "Mar",
    "Abr",
    "May",
    "Jun",
    "Jul",
    "Ago",
    "Sep",
    "Oct",
    "Nov",
    "Dic",
  ];

  const locale = {
    localize: {
      day: (n) => days[n],
      month: (n) => months[n],
    },
    formatLong: {
      date: () => "mm/dd/yyyy",
    },
  };

  return (
    <div className={cx("wrapper")}>
      <div className={cx("heading")}>
        <div className={cx("label")}>
          <div className={cx("hidden")}>
            <Link to={"/check-mapping"} className={cx("heading-label")}>
              RASTREA TU DENUNCIA
            </Link>
          </div>
          <button
            onClick={() => setShowPopup(true)}
            className={cx("heading-label-notice")}
          >
            AVISO DE PRIVACIDAD
          </button>
          <Link to={"/check-mapping"} className={cx("heading-label")}>
            RASTREA TU DENUNCIA
          </Link>
        </div>
        <h1 className={cx("title")}>Enviar denuncia</h1>
        <h2 className={cx("title-line")}></h2>
        <div className={cx("desc-content")}>
          <h6 className={cx("desc")}>
            Esta sección le permite denunciar una infracción al Código o a la
          </h6>
          <h6 className={cx("desc")}>
            regulación nacional, misma que será verificada por un grupo de
            expertos.
          </h6>
        </div>
        <div className={cx("desc-special-wrapper")}>
          <p className={cx("desc-special")}>
            Los datos proporcionados en este cuestionario son completamente
            privados y serán utilizados exclusivamente para fines internos. No
            se compartirán con terceros y se mantendrán bajo estrictas medidas
            de seguridad para garantizar su confidencialidad y protección.
          </p>
        </div>
        {/* <div className={cx("label")}>
          <button
            onClick={() => setShowPopup(true)}
            className={cx("heading-label-notice")}
          >
            AVISO DE PRIVACIDAD
          </button>
          <Link to={"/check-mapping"} className={cx("heading-label")}>
            RASTREA TU DENUNCIA
          </Link>
        </div> */}
      </div>
      <div className={cx("body")}>
        <div className={cx("body-form")}>
          <Image
            src={images.jotForm}
            alt="JotForm Icon"
            className={cx("icon-header")}
          />
          <h5 className={cx("body-title")}>
            Reportar infracciones del Código Internacional de la
            Comercialización de
          </h5>
          <h5 className={cx("body-title")}>
            Sucedáneos de la Leche Materna y las resoluciones pertinentes de la
            AMS
          </h5>
          <div className={cx("address")}>
            <div className={cx("address-heading")}>
              <h6 className={cx("address-title")}>Acerca de Usted</h6>
              <h6 className={cx("address-note")}>*Datos obligatorios</h6>
            </div>

            {/* <div className={cx("address-content")}>
              <div className={cx("address-item")}>
                <span className={cx("address-item-title")}>
                  1. Nombre completo*
                </span>
                <input
                  type="text"
                  placeholder="Nombre"
                  className={cx("address-input")}
                  value={houseNumber}
                  onChange={(e) => setHouseNumber(e.target.value)}
                />
              </div>
              <div className={cx("address-item")}>
                <span className={cx("address-item-title")}>2. Ciudad</span>
                <input
                  type="text"
                  placeholder="Cludad"
                  className={cx("address-input")}
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>
              <div className={cx("address-item")}>
                <span className={cx("address-item-title")}>3. Estado</span>
                <input
                  type="text"
                  placeholder="Estado"
                  className={cx("address-input")}
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                />
              </div>
              <div className={cx("address-item")}>
                <span className={cx("address-item-title")}>4. País</span>
                <input
                  type="text"
                  placeholder="País"
                  className={cx("address-input")}
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                />
              </div>
              <div className={cx("address-item")}>
                <span className={cx("address-item-title")}>
                  5. Correo Electrónico*
                </span>
                <input
                  type="text"
                  placeholder="Correo"
                  className={cx("address-input")}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className={cx("address-item")}>
                <span className={cx("address-item-title")}>6. Teléfono*</span>
                <input
                  type="text"
                  placeholder="Teléfono"
                  className={cx("address-input")}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div> */}

            <div className={cx("address-content-dropdown")}>
              <div className={cx("address-item-wrapper")}>
                <div className={cx("address-item")}>
                  <label className={cx("address-item-title")} htmlFor="nombre">
                    1. Nombre (Opcional)
                  </label>
                  <input
                    type="text"
                    id="nombre"
                    placeholder="Nombre"
                    className={cx("address-input")}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
                <div className={cx("address-item")}>
                  <label className={cx("address-item-title")} htmlFor="email">
                    2. Correo Electrónico (Opcional)
                  </label>
                  <input
                    type="text"
                    placeholder="Correo"
                    id="email"
                    className={cx("address-input")}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className={cx("address-item")}>
                  <label className={cx("address-item-title")} htmlFor="phone">
                    3. Teléfono (Opcional)
                  </label>
                  <input
                    type="text"
                    placeholder="Teléfono"
                    id="phone"
                    className={cx("address-input")}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>

              <div className={cx("desc-item")}>
                <span className={cx("address-title")}>
                  {" "}
                  Dónde se encontró la violación
                </span>
              </div>

              <div className={cx("address-item-wrapper")}>
                <div className={cx("address-item")}>
                  <label className={cx("address-item-title")}>1. Pais*</label>
                  <CustomSelect
                    options={countries}
                    placeHolder="País"
                    onChange={(option) => handleSelectCountry(option)}
                  />
                </div>
                <div className={cx("address-item")}>
                  <label className={cx("address-item-title")} htmlFor="state">
                    2. Estado*
                  </label>
                  {isStateCustom ? (
                    <input
                      type="text"
                      placeholder="Estado"
                      className={cx("address-input")}
                      value={state}
                      id="state"
                      onChange={(e) => setState(e.target.value)}
                    />
                  ) : (
                    <CustomSelect
                      options={states}
                      placeHolder="Estado"
                      onChange={(option) => handleSelectState(option)}
                    />
                  )}
                </div>
                <div className={cx("address-item")}>
                  <label className={cx("address-item-title")} htmlFor="town">
                    3. Municipio*
                  </label>
                  {isTownCustom ? (
                    <input
                      type="text"
                      id="town"
                      placeholder="Municipio"
                      className={cx("address-input")}
                      value={town}
                      onChange={(e) => setTown(e.target.value)}
                    />
                  ) : (
                    <CustomSelect
                      options={towns}
                      placeHolder="Municipio"
                      onChange={(option) => handleSelectTown(option)}
                    />
                  )}
                </div>
                <div className={cx("address-item")}>
                  <label className={cx("address-item-title")} htmlFor="city">
                    4. Colonia*
                  </label>
                  {isCityCustom ? (
                    <input
                      type="text"
                      placeholder="Colonia"
                      id="city"
                      className={cx("address-input")}
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                  ) : (
                    <CustomSelect
                      options={cities}
                      placeHolder="Colonia"
                      onChange={(option) => handleSelectCity(option)}
                    />
                  )}
                </div>
                <div className={cx("address-item")}>
                  <label
                    className={cx("address-item-title")}
                    htmlFor="postCode"
                  >
                    5. Código postal*
                  </label>

                  <input
                    type="text"
                    placeholder="Código postal"
                    id="postCode"
                    className={cx("address-input")}
                    value={postCode}
                    onChange={(e) => setPostCode(e.target.value)}
                  />
                </div>
                <div className={cx("address-item")} htmlFor="houseNumber">
                  <label className={cx("address-item-title")}>
                    6. Nombre del edificio, Calle y Número*
                  </label>
                  <input
                    type="text"
                    id="houseNumber"
                    placeholder="Nombre del edificio, Calle y Número"
                    className={cx("address-input")}
                    value={houseNumber}
                    onChange={(e) => setHouseNumber(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className={cx("body-desc")}>
            <h6 className={cx("desc-title")}>
              Cuéntenos sobre la práctica o actividad que considera que
              viola/infringe el Código
            </h6>

            <div className={cx("desc-item-content")}>
              <div className={cx("desc-item")}>
                <label className={cx("desc-item-title")}>
                  1. Fecha (Elegir en calendario)
                  <IoCalendarClearOutline className={cx("item-icon")} />
                </label>
                <div className={cx("select-date")}>
                  <DatePicker
                    locale={locale}
                    selected={startDate}
                    onChange={(date) => setStartDate(date)}
                  />
                  <MdCalendarMonth className={cx("select-date-icon")} />
                </div>
              </div>
              <div className={cx("desc-item")}>
                <div>
                  <label className={cx("desc-item-title")}>
                    2. Lugar (Seleccione)
                  </label>
                  <CustomSelect
                    options={locations}
                    placeHolder="Comercio"
                    onChange={(option) => handleChangeLocation(option)}
                  />
                </div>
                <div className={cx("additional-item")}>
                  {location && location.name === "Otro..." && (
                    <input
                      type="text"
                      placeholder="Lugar"
                      className={cx("additional-input")}
                      value={location.addtionalInfo}
                      onChange={handleChangeLocationAdditional}
                    />
                  )}
                </div>
              </div>
              <div className={cx("desc-item")}>
                <div>
                  <label className={cx("desc-item-title")}>
                    3. Compañía del producto (Seleccione)
                  </label>
                  <CustomSelect
                    options={companiesArray}
                    placeHolder="Compañía"
                    onChange={(option) => handleChangeCompany(option)}
                  />
                </div>
                <div className={cx("additional-item")}>
                  {company && company.name === "Otro..." && (
                    <input
                      type="text"
                      placeholder="Compañía"
                      className={cx("additional-input")}
                      value={company.addtionalInfo}
                      onChange={handleChangeCompanyAdditional}
                    />
                  )}
                </div>
              </div>

              <div className={cx("desc-item")}>
                <div>
                  <label className={cx("desc-item-title")}>
                    4. Marca del producto (Seleccione)
                  </label>
                  <CustomSelect
                    key={company.name}
                    options={brandsFilter}
                    placeHolder="Marca"
                    onChange={(option) => handleChangeBrand(option)}
                  />
                </div>
                <div className={cx("additional-item")}>
                  {brand && brand.name === "Otro..." && (
                    <input
                      type="text"
                      placeholder="Marca"
                      className={cx("additional-input")}
                      value={brand.addtionalInfo}
                      onChange={handleChangeBrandAdditional}
                    />
                  )}
                </div>
              </div>
              <div className={cx("desc-item")}>
                <div>
                  <label className={cx("desc-item-title")}>
                    5.Tipo de producto (Seleccione)
                  </label>
                  <CustomSelect
                    options={products}
                    placeHolder="Producto"
                    onChange={(option) => handleChangeProduct(option)}
                  />
                </div>
                <div className={cx("additional-item")}>
                  {productCovered && productCovered.name === "Otro..." && (
                    <input
                      type="text"
                      placeholder="Tipo de producto"
                      className={cx("additional-input")}
                      value={productCovered.additionalInfo}
                      onChange={handleChangeProductAdditional}
                    ></input>
                  )}
                </div>
              </div>
              <div className={cx("desc-item")}>
                <div>
                  <label className={cx("desc-item-title")}>
                    6. Tipo de violación/infracción (Seleccione)
                  </label>
                  <CustomSelect
                    options={violations}
                    placeHolder="Violation/Infracción"
                    onChange={(option) => handleChangeViolation(option)}
                  />
                </div>
                <div className={cx("additional-item")}>
                  {violation && violation.name === "Otro..." && (
                    <input
                      type="text"
                      placeholder="Violation/Infracción"
                      className={cx("additional-input")}
                      value={violation.additionalInfo}
                      onChange={handleChangeViolationAdditional}
                    ></input>
                  )}
                </div>
              </div>
            </div>

            <div className={cx("desc-item")}>
              <label
                className={cx("desc-item-title")}
                htmlFor="descriptionBreve"
              >
                7. Describa la denuncia que desea ingresar (500 caracteres
                máximo)
              </label>
              <textarea
                cols={50}
                rows={10}
                id="descriptionBreve"
                placeholder="Breve descripción"
                className={cx("desc-item-input")}
                onChange={handleDecriptionChange}
              />
            </div>
          </div>
          <div className={cx("upload")}>
            <div className={cx("upload-url")}>
              <label className={cx("upload-url-title")} htmlFor="urlUpload">
                Evidencia fotográfica
              </label>
              <div className={cx("upload-url-input-wrapper")}>
                <input
                  type="text"
                  id="urlUpload"
                  placeholder="Pegue la ruta que desea denunciar"
                  className={cx("upload-url-input")}
                  value={urlUpload}
                  onChange={(e) => setUrlUpload(e.target.value)}
                />
                <FaRegPaste className={cx("upload-url-icon")} />
              </div>
            </div>

            <div className={cx("upload-img")}>
              <label className={cx("upload-img-title")}>
                Fotos con buena calidad y sin rostros de personas humanas.
              </label>
              <div className={cx("upload-img-content")}>
                <label
                  className={cx("upload-button")}
                  htmlFor="images-file"
                >
                  Añadir imagen
                  <FiUpload className={cx("upload-icon")} />
                </label>
                {fileUpload.length > 0  || previewUrls.length > 0? (
                  <ul className={cx("uploaded-list")}>
                    {previewUrls.map((url, index) => (
                      <li key={index}>
                        <div>
                          <img src={url} className={cx("image-preview")}/>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <>
                    <div className={cx("upload-img-wrapper")}>
                      <span className={cx("upload-img-input-title")}>
                        Adjunte sus imágenes aquí
                      </span>
                    </div>
                  </>
                )}
                <input
                  type="file"
                  id="images-file"
                  ref={fileInputRef}
                  style={{ display: "none" }}
                  multiple
                  onChange={handleChangeInputFileImage}
                />
              </div>
            </div>
          </div>
          <div className={cx("footer-form")}>
            <button className={cx("submit-btn")} onClick={handleSubmit}>
              <Image
                src={images.jotFormBtn}
                className={cx("submit-btn-img")}
                alt="button"
              />
            </button>
            <Image
              src={images.jotForm1}
              alt="JotForm Icon"
              className={cx("icon-bottom")}
            />
          </div>
        </div>
      </div>
      <PopupModal show={showPopup} onHide={() => setShowPopup(false)} />
      <SubmitModal
        show={showSubmit}
        onHide={() => setShowSubmit(false)}
        isLoading={isLoadingSubmitJotForm}
      />
    </div>
  );
};

export default JotForm;
