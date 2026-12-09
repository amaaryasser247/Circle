
import {
  Navbar as HeroUiNavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem
} from "@heroui/navbar";

import {
  DropdownItem,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  Avatar
} from "@heroui/react";

import { useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Bell, Home, User } from "lucide-react";
import { authContext } from "../contexts/authContext";

export default function Navbar() {

  const { setIsAuthenticated, isAuthenticated, user } = useContext(authContext);
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("token");
   
    setIsAuthenticated(false);
  }

  return (
    <HeroUiNavbar position="sticky" className="border-b border-slate-200 bg-white">

      <NavbarBrand>
        <p className="font-bold text-inherit">
          <Link to={"/"}>Circle</Link>
        </p>
      </NavbarBrand>

      <NavbarContent className="hidden sm:flex gap-2 rounded-full border border-slate-200 bg-slate-50 px-2 py-1" justify="center">
        <NavbarItem>
          <NavLink
            to={"/"}
            end
            className={({ isActive }) =>
              `flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold transition ${
                isActive
                  ? "bg-white text-blue-600 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`
            }
          >
            <Home size={16} />
            <span>Feed</span>
          </NavLink>
        </NavbarItem>

        <NavbarItem>
          <NavLink
            to={"/profile"}
            className={({ isActive }) =>
              `flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold transition ${
                isActive
                  ? "bg-white text-blue-600 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`
            }
          >
            <User size={16} />
            <span>Profile</span>
          </NavLink>
        </NavbarItem>

        <NavbarItem>
          <NavLink
            to={"/notifications"}
            className={({ isActive }) =>
              `flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold transition ${
                isActive
                  ? "bg-white text-blue-600 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`
            }
          >
            <Bell size={16} />
            <span>Notifications</span>
          </NavLink>
        </NavbarItem>
      </NavbarContent>

      {!isAuthenticated ? (
        <NavbarContent justify="end">
          <NavbarItem className="hidden lg:flex">
            <Link to={"/auth/signin"}>Login</Link>
          </NavbarItem>

          <NavbarItem>
            <Link to={"/auth/signup"}>Signup</Link>
          </NavbarItem>
        </NavbarContent>
      ) : (
        <NavbarContent justify="end">
          <NavbarItem>
            <Dropdown placement="bottom-end">
              <DropdownTrigger>
                <Avatar
                  isBordered
                  as="button"
                  className="transition-transform"
                  color="secondary"
                  name={user?.name || "User"}
                  size="sm"
                  src={user?.photo || "https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/default-profile.png"}
                />
              </DropdownTrigger>

              <DropdownMenu aria-label="Profile Actions" variant="flat">
                <DropdownItem key="profile" className="h-14 gap-2">
                  <p className="font-semibold">Signed in as</p>
                  <p className="font-semibold">{user?.email}</p>
                </DropdownItem>

                <DropdownItem key="go-profile" onPress={() => navigate("/profile")}>
                  Profile
                </DropdownItem>

                <DropdownItem key="settings" onPress={() => navigate("/settings")}>
                  Settings
                </DropdownItem>

                <DropdownItem key="logout" color="danger" onPress={logout}>
                  Log Out
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </NavbarItem>
        </NavbarContent>
      )}

    </HeroUiNavbar>
  );
}
