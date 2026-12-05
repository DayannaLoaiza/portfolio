import "./CertCorners.css";

/** Esquinas de credencial; el color sale de `--lc` (r,g,b) del contenedor. */
export function CertCorners() {
  return (
    <>
      <span className="cert-corner cert-corner--tl" aria-hidden="true" />
      <span className="cert-corner cert-corner--tr" aria-hidden="true" />
      <span className="cert-corner cert-corner--bl" aria-hidden="true" />
      <span className="cert-corner cert-corner--br" aria-hidden="true" />
    </>
  );
}
