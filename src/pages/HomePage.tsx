import { Gauge, LucideLink, QrCode, ShieldCheck } from "lucide-react";
import { Button } from "../components/common/Button";
import { Input } from "../components/common/Input";
import { Header } from "../components/home/Header";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useState } from "react";
import { createShortenedUrl } from "../api/url";

interface IShortenedUrl {
  original: string;
  shortened: string;
}

interface IFormInput {
  originalUrl: string;
}

export const HomePage = () => {
  const [urlList, setUrlList] = useState<IShortenedUrl[]>([]);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<IFormInput>();

  const onSubmit: SubmitHandler<IFormInput> = async (data) => {
    try {
      const { url, shortUrl } = await createShortenedUrl({
        originalUrl: data.originalUrl,
      });

      setUrlList((prevList) => [
        ...prevList,
        {
          original: url,
          shortened: shortUrl,
        },
      ]);
      reset();
      // biome-ignore lint/suspicious/noExplicitAny: <explanation>
    } catch (error: any) {
      // React Hook Form tiene un método para setear errores
      setError("originalUrl", {
        type: "manual",
        message:
          error.response?.data?.message ||
          "Error al acortar la URL. Inténtalo de nuevo.",
      });
      console.error("Error al acortar la URL:", error);
    }
  };

  return (
    <>
      <Header />
      <section className="relative overflow-hidden">
        <div className="container mx-auto grid md:grid-cols-2 gap-10 items-center py-16">
          <div className="space-y-6 animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Acortador de URL para compartir enlaces sin esfuerzo
            </h1>
            <p className="text-lg text-muted-foreground max-w-prose">
              Convierte enlaces largos en URLs cortas y personalizadas.
              Seguimiento en tiempo real, códigos QR y analíticas para tus
              campañas.
            </p>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col sm:flex-row gap-3 items-start"
            >
              <Input
                placeholder="https://www.example.com"
                {...register("originalUrl", {
                  required: "La URL es requerida",
                  pattern: {
                    value: /^(ftp|http|https):\/\/[^ "]+$/,
                    message: "Ingresa una URL válida",
                  },
                })}
                error={errors.originalUrl?.message}
              />
              <Button
                leftIcon={<LucideLink className="w-4 h-4" />}
                type="submit"
                variant="primary"
                size="sm"
                loading={isSubmitting}
              >
                Acortar url
              </Button>
            </form>
            <div className="flex flex-col gap-2">
              {urlList.map((urlItem, index) => (
                <div key={index} className="bg-gray-100 p-3 rounded-md">
                  <p className="text-sm text-gray-500">
                    Original:{" "}
                    <a
                      href={urlItem.original}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {urlItem.original}
                    </a>
                  </p>
                  <p className="text-sm font-medium">
                    Acortada:{" "}
                    <a
                      href={urlItem.shortened}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {urlItem.shortened}
                    </a>
                  </p>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <ShieldCheck className="opacity-80" /> Seguro
              </div>
              <div className="flex items-center gap-2">
                <Gauge className="opacity-80" /> Rápido
              </div>
              <div className="flex items-center gap-2">
                <QrCode className="opacity-80" /> QR
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
