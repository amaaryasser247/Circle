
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
import { Bell, Home, Languages, LogOut, Moon, Settings, Sun, User } from "lucide-react";
import { authContext } from "../contexts/authContext";
import { ThemeContext } from "../contexts/ThemeContext";
import { LanguageContext } from "../contexts/LanguageContext";

export default function Navbar() {

  const { setIsAuthenticated, isAuthenticated, user } = useContext(authContext);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { lang, toggleLang, t } = useContext(LanguageContext);
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("token");
   
    setIsAuthenticated(false);
  }

  return (
    <HeroUiNavbar
      position="sticky"
      maxWidth="xl"
      className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
    >

      <NavbarBrand className="flex-1 basis-0">
        <p className="text-lg font-bold text-slate-900 dark:text-white">
          <Link to={"/"}>Circle</Link>
        </p>
      </NavbarBrand>

      {isAuthenticated && (
        <NavbarContent
          className="flex-none flex gap-1 sm:gap-2 rounded-full border border-slate-200 bg-slate-50 px-1.5 sm:px-2 py-1 dark:border-slate-700 dark:bg-slate-800"
          justify="center"
        >
          <NavbarItem>
            <NavLink
              to={"/"}
              end
              aria-label={t("feed")}
              title={t("feed")}
              className={({ isActive }) =>
                `flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1.5 sm:py-1 text-sm font-semibold transition ${
                  isActive
                    ? "bg-white text-blue-600 shadow-xs dark:bg-slate-700 dark:text-blue-400"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                }`
              }
            >
              <Home size={18} className="sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">{t("feed")}</span>
            </NavLink>
          </NavbarItem>

          <NavbarItem>
            <NavLink
              to={"/profile"}
              aria-label={t("profile")}
              title={t("profile")}
              className={({ isActive }) =>
                `flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1.5 sm:py-1 text-sm font-semibold transition ${
                  isActive
                    ? "bg-white text-blue-600 shadow-xs dark:bg-slate-700 dark:text-blue-400"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                }`
              }
            >
              <User size={18} className="sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">{t("profile")}</span>
            </NavLink>
          </NavbarItem>

          <NavbarItem>
            <NavLink
              to={"/notifications"}
              aria-label={t("notifications")}
              title={t("notifications")}
              className={({ isActive }) =>
                `flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1.5 sm:py-1 text-sm font-semibold transition ${
                  isActive
                    ? "bg-white text-blue-600 shadow-xs dark:bg-slate-700 dark:text-blue-400"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                }`
              }
            >
              <Bell size={18} className="sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">{t("notifications")}</span>
            </NavLink>
          </NavbarItem>
        </NavbarContent>
      )}

      {!isAuthenticated ? (
        <NavbarContent justify="end" className="flex-1 basis-0 gap-1.5 sm:gap-2">
          <NavbarItem>
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Toggle language"
              title={lang === "en" ? "التبديل للعربية" : "Switch to English"}
              className="inline-flex h-8 items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Languages size={14} />
              <span>{t("switchLangLabel")}</span>
            </button>
          </NavbarItem>

          <NavbarItem>
            <button
              type="button"
              onClick={(e) => toggleTheme(e)}
              aria-label="Toggle dark mode"
              title={theme === "dark" ? t("lightMode") : t("darkMode")}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 transition-all duration-300 hover:bg-slate-100 active:scale-90 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-400 dark:hover:bg-slate-700"
            >
              <span
                className={`inline-flex transition-transform duration-500 ${
                  theme === "dark" ? "rotate-180" : "rotate-0"
                }`}
              >
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </span>
            </button>
          </NavbarItem>

          <NavbarItem>
            <Link to={"/auth/signin"} className="text-xs sm:text-sm font-semibold text-slate-700 hover:text-blue-600 dark:text-slate-200 dark:hover:text-blue-400">
              {t("login")}
            </Link>
          </NavbarItem>

          <NavbarItem>
            <Link to={"/auth/signup"} className="rounded-full bg-blue-600 px-3 py-1.5 text-xs sm:text-sm font-semibold text-white hover:bg-blue-700">
              {t("signup")}
            </Link>
          </NavbarItem>
        </NavbarContent>
      ) : (
        <NavbarContent justify="end" className="flex-1 basis-0 gap-1.5 sm:gap-2">
          <NavbarItem>
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Toggle language"
              title={lang === "en" ? "التبديل للعربية" : "Switch to English"}
              className="inline-flex h-8 items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Languages size={14} />
              <span>{t("switchLangLabel")}</span>
            </button>
          </NavbarItem>

          <NavbarItem>
            <button
              type="button"
              onClick={(e) => toggleTheme(e)}
              aria-label="Toggle dark mode"
              title={theme === "dark" ? t("lightMode") : t("darkMode")}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 transition-all duration-300 hover:bg-slate-100 active:scale-90 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-400 dark:hover:bg-slate-700"
            >
              <span
                className={`inline-flex transition-transform duration-500 ${
                  theme === "dark" ? "rotate-180" : "rotate-0"
                }`}
              >
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </span>
            </button>
          </NavbarItem>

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
                  <p className="font-semibold">{t("signedInAs")}</p>
                  <p className="font-semibold truncate max-w-48">{user?.email}</p>
                </DropdownItem>

                <DropdownItem
                  key="go-profile"
                  startContent={<User size={15} />}
                  onPress={() => navigate("/profile")}
                >
                  {t("profile")}
                </DropdownItem>

                <DropdownItem
                  key="notifications"
                  startContent={<Bell size={15} />}
                  onPress={() => navigate("/notifications")}
                >
                  {t("notifications")}
                </DropdownItem>

                <DropdownItem
                  key="settings"
                  startContent={<Settings size={15} />}
                  onPress={() => navigate("/settings")}
                >
                  {t("settings")}
                </DropdownItem>

                <DropdownItem
                  key="logout"
                  color="danger"
                  startContent={<LogOut size={15} />}
                  onPress={logout}
                >
                  {t("logout")}
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </NavbarItem>
        </NavbarContent>
      )}

    </HeroUiNavbar>
  );
}
