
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
import { Bell, Home, LogOut, Settings, User } from "lucide-react";
import { authContext } from "../contexts/authContext";

export default function Navbar() {

  const { setIsAuthenticated, isAuthenticated, user } = useContext(authContext);
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("token");
   
    setIsAuthenticated(false);
  }

  return (
    <HeroUiNavbar
      position="sticky"
      maxWidth="xl"
      className="border-b border-slate-200 bg-white"
    >

      <NavbarBrand className="flex-1 basis-0">
        <p className="text-lg font-bold text-inherit">
          <Link to={"/"}>Circle</Link>
        </p>
      </NavbarBrand>

      {isAuthenticated && (
        <NavbarContent
          className="flex-none flex gap-1 sm:gap-2 rounded-full border border-slate-200 bg-slate-50 px-1.5 sm:px-2 py-1"
          justify="center"
        >
          <NavbarItem>
            <NavLink
              to={"/"}
              end
              aria-label="Feed"
              title="Feed"
              className={({ isActive }) =>
                `flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1.5 sm:py-1 text-sm font-semibold transition ${
                  isActive
                    ? "bg-white text-blue-600 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`
              }
            >
              <Home size={18} className="sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Feed</span>
            </NavLink>
          </NavbarItem>

          <NavbarItem>
            <NavLink
              to={"/profile"}
              aria-label="Profile"
              title="Profile"
              className={({ isActive }) =>
                `flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1.5 sm:py-1 text-sm font-semibold transition ${
                  isActive
                    ? "bg-white text-blue-600 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`
              }
            >
              <User size={18} className="sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Profile</span>
            </NavLink>
          </NavbarItem>

          <NavbarItem>
            <NavLink
              to={"/notifications"}
              aria-label="Notifications"
              title="Notifications"
              className={({ isActive }) =>
                `flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1.5 sm:py-1 text-sm font-semibold transition ${
                  isActive
                    ? "bg-white text-blue-600 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`
              }
            >
              <Bell size={18} className="sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Notifications</span>
            </NavLink>
          </NavbarItem>
        </NavbarContent>
      )}

      {!isAuthenticated ? (
        <NavbarContent justify="end" className="flex-1 basis-0 gap-3">
          <NavbarItem>
            <Link to={"/auth/signin"} className="text-sm font-semibold text-slate-700 hover:text-blue-600">
              Login
            </Link>
          </NavbarItem>

          <NavbarItem>
            <Link to={"/auth/signup"} className="rounded-full bg-blue-600 px-3.5 py-1.5 text-sm font-semibold text-white hover:bg-blue-700">
              Signup
            </Link>
          </NavbarItem>
        </NavbarContent>
      ) : (
        <NavbarContent justify="end" className="flex-1 basis-0">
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
                  <p className="font-semibold truncate max-w-48">{user?.email}</p>
                </DropdownItem>

                <DropdownItem
                  key="go-profile"
                  startContent={<User size={15} />}
                  onPress={() => navigate("/profile")}
                >
                  Profile
                </DropdownItem>

                <DropdownItem
                  key="notifications"
                  startContent={<Bell size={15} />}
                  onPress={() => navigate("/notifications")}
                >
                  Notifications
                </DropdownItem>

                <DropdownItem
                  key="settings"
                  startContent={<Settings size={15} />}
                  onPress={() => navigate("/settings")}
                >
                  Settings
                </DropdownItem>

                <DropdownItem
                  key="logout"
                  color="danger"
                  startContent={<LogOut size={15} />}
                  onPress={logout}
                >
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
