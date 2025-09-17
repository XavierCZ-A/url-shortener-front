import { Link } from "../common/Link";

export const Header = () => {
  return (
    <>
      <div className="flex justify-between items-center py-5 px-8 shadow-xs">
        <p>CortaLink</p>

        <div className="space-x-3">
          <Link
            to="/login"
            className="text-sm text-black hover:bg-blue-400 py-2 px-4 rounded-md hover:text-white"
          >
            Iniciar sesion
          </Link>

          <Link
            to="/url"
            className="text-sm bg-blue-500 text-white font-bold py-2 px-4 rounded-md"
          >
            Crear cuenta
          </Link>
        </div>
      </div>
    </>
  );
};
