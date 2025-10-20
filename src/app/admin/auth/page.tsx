"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/redux/hooks";
import { login } from "@/redux/slices/adminSlice";
import Button from "@/components/shared/Button";
import styles from "./page.module.scss";

export default function AdminLoginPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    if (!username || !password) {
      alert("Введите имя пользователя и пароль!");
      return;
    }

    dispatch(login(null));
    router.push("/admin/services");
  }

  return (
    <div className={styles.root}>
      <h1 className="text-black text-2xl text-center mb-8 font-bold">Вход в админ-панель</h1>

      <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">
            Имя пользователя
          </label>
          <input
            type="text"
            name="name"
            id="name"
            required
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="Введите имя пользователя"
            value={username}
            onChange={e => setUsername(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">
            Пароль
          </label>
          <input
            type="text"
            name="name"
            id="name"
            required
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="Введите ваш пароль"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
        </div>

        <Button text="Войти" />
      </form>
    </div>
  );
}
