import { Menu } from "@/types/menu";

/**
 * Header navigation. Anchors point at homepage sections. The
 * CTA button is rendered separately in Header, not as a menu item.
 */
const menuData: Menu[] = [
  { id: 1, title: "What we do", path: "/#capabilities", newTab: false },
  { id: 4, title: "Where we work", path: "/#sectors", newTab: false },
  { id: 3, title: "Partner with us", path: "/#operators", newTab: false },
  { id: 2, title: "Contact", path: "/#contact", newTab: false },
];

export default menuData;
