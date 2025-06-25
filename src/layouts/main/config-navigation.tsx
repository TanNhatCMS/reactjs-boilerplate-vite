// Icons
import {
  HomeIcon,
  ShoppingBagIcon,
  ShoppingCartIcon,
  UserIcon,
  HeartIcon,
} from "lucide-react";

// Navigation data
export const mainNavigation = [
  {
    title: "Home",
    path: "/",
    icon: <HomeIcon />,
  },
  {
    title: "Products",
    path: "/products",
    icon: <ShoppingBagIcon />,
  },
  {
    title: "Cart",
    path: "/cart",
    icon: <ShoppingCartIcon />,
  },
];

export const userMenuItems = [
  {
    title: "Profile",
    path: "/profile",
    icon: <UserIcon />,
  },
  {
    title: "Orders",
    path: "/orders",
    icon: <ShoppingBagIcon />,
  },
  {
    title: "Wishlist",
    path: "/wishlist",
    icon: <HeartIcon />,
  },
];

// Categories for dropdown
export const categories = [
  { label: "Phones", value: "phones" },
  { label: "Laptops", value: "laptops" },
  { label: "Tablets", value: "tablets" },
  { label: "Accessories", value: "accessories" },
  { label: "Watches", value: "watches" },
];
