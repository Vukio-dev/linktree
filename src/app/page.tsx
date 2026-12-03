import Image from "next/image";
import darioAsl from "../assets/darioAsl.jpg";
import { Button } from "@/components/ui/button";
import { Surface, SurfaceInset } from "@/components/ui/surface";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import LinkButton from "./LinkButton";
import TreeLogoSvg from "./TreeLogoSvg";

const SITE_URL = "https://linktree.vukio.dev";
const PORTFOLIO_URL = "https://vukio.dev";
const CONTACT_EMAIL = "dariomartk@gmail.com";

const socialLinks = {
  linkedin:
    "https://www.linkedin.com/in/dar%C3%ADo-mart%C3%ADnez-kostyuk-931994330/",
  github: "https://github.com/000Volk000",
  twitter: "https://x.com/000Volk000",
  bluesky: "https://bsky.app/profile/vukio.dev",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: "Linktree de Darío Martínez Kostyuk (Vukio)",
  url: SITE_URL,
  inLanguage: "es",
  mainEntity: {
    "@type": "Person",
    name: "Darío Martínez Kostyuk",
    givenName: "Darío",
    familyName: "Martínez Kostyuk",
    alternateName: [
      "Dario Martinez Kostyuk",
      "Vukio",
      "000Volk000",
      "Darío Martínez",
      "Dario Martinez",
      "Darío Kostyuk",
      "Dario Kostyuk",
    ],
    url: SITE_URL,
    email: CONTACT_EMAIL,
    image: `${SITE_URL}/opengraph-image.jpg`,
    description:
      "Linktree de Darío Martínez Kostyuk (Vukio), estudiante de Ingeniería Informática en la UCO, apasionado de Rust, Kubernetes y Linux.",
    knowsAbout: ["Rust", "Kubernetes", "Linux", "Self-hosting"],
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Universidad de Córdoba",
      url: "https://www.uco.es",
    },
    sameAs: [PORTFOLIO_URL, ...Object.values(socialLinks)],
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="mx-auto flex min-h-dvh w-full max-w-lg flex-col gap-6 px-4 py-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:px-6 sm:py-6">
        <header className="flex items-center justify-between gap-3 rounded-[18px] border border-border-default bg-glass p-2 pl-3.5 shadow-[0_4px_20px_oklch(0_0_0/0.04)] backdrop-blur-md dark:shadow-none">
          <div className="inline-flex items-center gap-2.5">
            <TreeLogoSvg
              className="size-6 shrink-0 text-accent"
              aria-hidden="true"
            />
            <span className="font-sans text-base font-semibold tracking-tight text-foreground">
              linktree
              <span className="font-mono font-medium text-accent">
                .vukio.dev
              </span>
            </span>
          </div>
          <ThemeToggle />
        </header>

        <main className="reveal-in my-auto flex w-full flex-col items-center gap-6 py-4">
          <div className="flex flex-col items-center gap-3.5 text-center">
            <Surface elevation={2} radius={32} padding={6}>
              <SurfaceInset className="overflow-hidden border border-border-subtle">
                <Image
                  src={darioAsl}
                  alt="Darío Martínez Kostyuk"
                  width={160}
                  height={160}
                  quality={90}
                  placeholder="blur"
                  preload
                  sizes="(max-width: 640px) 128px, 144px"
                  className="block size-32 object-cover sm:size-36"
                />
              </SurfaceInset>
            </Surface>

            <div className="flex flex-col items-center gap-1.5">
              <p className="font-mono text-xs text-muted">
                <span className="font-medium text-accent">Vukio</span> ·
                Córdoba, España
              </p>
              <h1
                className="text-center font-sans font-semibold tracking-[-0.025em] text-foreground"
                style={{
                  fontSize: "clamp(1.625rem, 1.35rem + 1.1vw, 2.125rem)",
                  lineHeight: 1.1,
                }}
              >
                Darío Martínez Kostyuk
              </h1>
              <p className="text-center font-mono text-xs leading-relaxed text-foreground-secondary sm:text-[13px]">
                Ingeniería Informática (UCO) · Rust, Kubernetes y Linux
              </p>
            </div>
          </div>

          <div className="flex w-full max-w-[22rem] flex-col items-center gap-3">
            <Button
              variant="primary-radial"
              href={PORTFOLIO_URL}
              target="_blank"
              rel="me noopener noreferrer"
              className="min-h-[3.25rem] w-full rounded-[12px] px-5 py-2.5 text-[1.03125rem] font-semibold"
            >
              Portfolio
            </Button>

            <div className="flex w-full items-center gap-3 py-0.5">
              <span
                className="h-px flex-1 bg-border-subtle"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                Redes y canales
              </span>
              <span
                className="h-px flex-1 bg-border-subtle"
                aria-hidden="true"
              />
            </div>

            <nav
              aria-label="Redes sociales y contacto"
              className="flex w-full flex-col gap-2.5"
            >
              <LinkButton
                text="Correo"
                href={`mailto:${CONTACT_EMAIL}`}
                icon={
                  <svg
                    viewBox="0 0 24 24"
                    width="22"
                    height="22"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.85}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2.5" />
                    <path d="M3.5 7.5L12 13.25L20.5 7.5" />
                  </svg>
                }
                variant="email"
              />
              <LinkButton
                text="LinkedIn"
                href={socialLinks.linkedin}
                icon={
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M18.3362 18.339H15.6707V14.1622C15.6707 13.1662 15.6505 11.8845 14.2817 11.8845C12.892 11.8845 12.6797 12.9683 12.6797 14.0887V18.339H10.0142V9.75H12.5747V10.9207H12.6092C12.967 10.2457 13.837 9.53325 15.1367 9.53325C17.8375 9.53325 18.337 11.3108 18.337 13.6245V18.339H18.3362ZM7.00373 8.57475C6.14573 8.57475 5.45648 7.88025 5.45648 7.026C5.45648 6.1725 6.14648 5.47875 7.00373 5.47875C7.85873 5.47875 8.55173 6.1725 8.55173 7.026C8.55173 7.88025 7.85798 8.57475 7.00373 8.57475ZM8.34023 18.339H5.66723V9.75H8.34023V18.339ZM19.6697 3H4.32923C3.59498 3 3.00098 3.5805 3.00098 4.29675V19.7033C3.00098 20.4202 3.59498 21 4.32923 21H19.6675C20.401 21 21.001 20.4202 21.001 19.7033V4.29675C21.001 3.5805 20.401 3 19.6675 3H19.6697Z"></path>
                  </svg>
                }
                variant="linkedin"
              />
              <LinkButton
                text="GitHub"
                href={socialLinks.github}
                icon={
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    height="24"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M12.001 2C6.47598 2 2.00098 6.475 2.00098 12C2.00098 16.425 4.86348 20.1625 8.83848 21.4875C9.33848 21.575 9.52598 21.275 9.52598 21.0125C9.52598 20.775 9.51348 19.9875 9.51348 19.15C7.00098 19.6125 6.35098 18.5375 6.15098 17.975C6.03848 17.6875 5.55098 16.8 5.12598 16.5625C4.77598 16.375 4.27598 15.9125 5.11348 15.9C5.90098 15.8875 6.46348 16.625 6.65098 16.925C7.55098 18.4375 8.98848 18.0125 9.56348 17.75C9.65098 17.1 9.91348 16.6625 10.201 16.4125C7.97598 16.1625 5.65098 15.3 5.65098 11.475C5.65098 10.3875 6.03848 9.4875 6.67598 8.7875C6.57598 8.5375 6.22598 7.5125 6.77598 6.1375C6.77598 6.1375 7.61348 5.875 9.52598 7.1625C10.326 6.9375 11.176 6.825 12.026 6.825C12.876 6.825 13.726 6.9375 14.526 7.1625C16.4385 5.8625 17.276 6.1375 17.276 6.1375C17.826 7.5125 17.476 8.5375 17.376 8.7875C18.0135 9.4875 18.401 10.375 18.401 11.475C18.401 15.3125 16.0635 16.1625 13.8385 16.4125C14.201 16.725 14.5135 17.325 14.5135 18.2625C14.5135 19.6 14.501 20.675 14.501 21.0125C14.501 21.275 14.6885 21.5875 15.1885 21.4875C19.259 20.1133 21.9999 16.2963 22.001 12C22.001 6.475 17.526 2 12.001 2Z"></path>
                  </svg>
                }
                variant="github"
              />
              <LinkButton
                text="Twitter / X"
                href={socialLinks.twitter}
                icon={
                  <svg
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    height="18"
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M5.026 15c6.038 0 9.341-5.003 9.341-9.334 0-.14 0-.282-.006-.422A6.685 6.685 0 0 0 16 3.542a6.658 6.658 0 0 1-1.889.518 3.301 3.301 0 0 0 1.447-1.817 6.533 6.533 0 0 1-2.087.793A3.286 3.286 0 0 0 7.875 6.03a9.325 9.325 0 0 1-6.767-3.429 3.289 3.289 0 0 0 1.018 4.382A3.323 3.323 0 0 1 .64 6.575v.045a3.288 3.288 0 0 0 2.632 3.218 3.203 3.203 0 0 1-.865.115 3.23 3.23 0 0 1-.614-.057 3.283 3.283 0 0 0 3.067 2.277A6.588 6.588 0 0 1 .78 13.58a6.32 6.32 0 0 1-.78-.045A9.344 9.344 0 0 0 5.026 15z"></path>
                  </svg>
                }
                secondaryIcon={
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    height="17"
                    width="17"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
                  </svg>
                }
                variant="twitter"
              />
              <LinkButton
                text="Bluesky"
                href={socialLinks.bluesky}
                icon={
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    height="22"
                    width="22"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 0 1-.415-.056c.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.206-.659-.298-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8Z"></path>
                  </svg>
                }
                variant="bluesky"
              />
            </nav>
          </div>
        </main>
      </div>
    </>
  );
}
