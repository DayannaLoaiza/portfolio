import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  compress: true,
  poweredByHeader: false,
  // No hay pagina indice de proyectos: quien recorte la URL de un caso de
  // estudio vuelve a la seccion de la home en vez de ver un 404.
  async redirects() {
    return [
      { source: "/proyectos", destination: "/#projects", permanent: false },
    ];
  },
};

export default nextConfig;
