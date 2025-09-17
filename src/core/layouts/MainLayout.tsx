import { Outlet } from "react-router";
export const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 container mx-auto">
        <Outlet />
      </main>
    </div>
  );
};
