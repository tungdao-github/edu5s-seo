"use client";
// import { IUser } from "@/test/services/typings";
// import { getUser } from "@/test/services/user";
import { useEffect, useState } from "react";
import { IUser } from "../services/typings";
import { getUser } from "../services/user";
// import { getUser } from "@/app/services/user";
// import { IUser } from "@/app/services/typings";

export function useAuth() {
  const [user, setUser] = useState<IUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("edu5s_token");
    if (!token) {
      setLoading(false);
      return;
    }
    getUser()
      .then((res) => {
        if (res.data?.data) setUser(res.data.data);
      })
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const isInstructor = user?.roles?.includes("Instructor") ?? false;
  const isAdmin = user?.roles?.includes("Admin") ?? false;

  const logout = () => {
    localStorage.removeItem("edu5s_token");
    window.location.href = "/";
  };

  return { user, loading, isInstructor, isAdmin, logout };
}
