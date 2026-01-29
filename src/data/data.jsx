import { FaRoad, FaHome, FaBuilding } from "react-icons/fa";

export const bgImages = [
  "/projects/bg1.jpg",
  "/projects/bg2.jpg",
  "/projects/bg3.jpg",
  "/projects/bg4.jpg",
];

export const services = [
  { name: "Bridge Construction", icon: <FaBuilding size={40} /> },
  { name: "Road Infrastructure", icon: <FaRoad size={40} /> },
  { name: "Residential & Commercial", icon: <FaHome size={40} /> },
];

export const projectGroups = [
  {
    title: "Bridge Construction",
    images: ["/projects/Bridge Construction1.jpg", "/projects/Bridge Construction2.jpg"],
  },
  {
    title: "Road Infrastructure",
    images: ["/projects/Road-Contractor1.jpg", "/projects/Road-Contractor2.webp"],
  },
  {
    title: "Residential & Commercial",
    images: ["/projects/Residential Site1.jpg", "/projects/Residential Site2.jpg"] // updated here
  },
];
