import { useContext, useState, type FormEvent } from "react";
import { Button, Input, addToast } from "@heroui/react";
import { KeyRound } from "lucide-react";
import { usersService } from "../services/usersService";
import { LanguageContext } from "../contexts/LanguageContext";

export default function Settings() {
  const { t } = useContext(LanguageContext);
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const hasMismatch =
    Boolean(confirmPassword) && newPassword !== confirmPassword;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (!password || !newPassword) {
      addToast({
        title: "Error",
        description: "Please fill in all fields",
        color: "danger",
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      addToast({
        title: "Error",
        description: "passwords dont match",
        color: "danger",
      });
      return;
    }

    try {
      setIsLoading(true);
      const res = await usersService.changePassword({
        password,
        newPassword,
      });

      if (res.data?.token) {
        localStorage.setItem("token", res.data.token);
      }

      addToast({
        title: "Success",
        description: res.message || "Password updated successfully",
        color: "success",
      });

      setPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message ?? "Failed to update password";
      addToast({
        title: "Error",
        description: msg,
        color: "danger",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-10">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
            <KeyRound size={20} />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              {t("changePassword")}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t("changePasswordSubtitle")}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label={t("currentPassword")}
            type="password"
            variant="bordered"
            value={password}
            onValueChange={setPassword}
            isRequired
          />
          <Input
            label={t("newPassword")}
            type="password"
            variant="bordered"
            value={newPassword}
            onValueChange={setNewPassword}
            isRequired
          />
          <Input
            label={t("confirmNewPassword")}
            type="password"
            variant="bordered"
            value={confirmPassword}
            onValueChange={setConfirmPassword}
            isInvalid={hasMismatch}
            errorMessage={hasMismatch ? t("passwordsDontMatch") : undefined}
            isRequired
          />

          <Button
            type="submit"
            color="primary"
            isLoading={isLoading}
            className="w-full font-semibold"
          >
            {t("updatePassword")}
          </Button>
        </form>
      </div>
    </div>
  );
}

