import { Route } from "react-router";
import { Routes } from "react-router";
import { MainLayout } from "../core/layouts/MainLayout";
import { HomePage } from "../pages/HomePage";
import { UrlPage } from "../pages/UrlPage";
import { LoginPage } from "../pages/LoginPage";

export const AppRoute = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}></Route>
      <Route path="/" element={<HomePage />}></Route>
      <Route path="/url" element={<UrlPage />}></Route>
      <Route path="/login" element={<LoginPage />}></Route>
    </Routes>
  );
};
