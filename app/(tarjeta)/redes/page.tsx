import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { RedesAgenda } from "@/components/site/RedesAgenda";
import { brand, phone, social, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Redes",
  description:
    "Instagram, Facebook, sitio web y WhatsApp de VitaDentis, consultorio dental en Metepec.",
  alternates: { canonical: "/redes" },
  openGraph: {
    title: "Redes de VitaDentis",
    description: "Instagram, Facebook, sitio web y WhatsApp del consultorio en Metepec.",
    url: "/redes",
    images: [{ url: "/marca/logo-circular.png", width: 1023, height: 1024, alt: "VitaDentis" }],
  },
};

const linkClass =
  "flex min-h-16 items-center gap-3 rounded-2xl bg-canvas px-3 py-3 transition hover:bg-aqua-mist active:scale-[0.99]";

type CardLink = {
  href: string;
  title: string;
  subtitle: string;
  icon: ReactNode;
  external?: boolean;
};

function LinkBody({ item }: { item: CardLink }) {
  return (
    <>
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue text-white">
        {item.icon}
      </span>
      <span className="min-w-0">
        <span className="block font-display text-base font-bold leading-tight text-navy">{item.title}</span>
        <span className="mt-0.5 block truncate text-sm text-ink">{item.subtitle}</span>
      </span>
    </>
  );
}

const links: CardLink[] = [
  {
    href: "https://www.instagram.com/vitadentis.mx/",
    title: "Instagram",
    subtitle: "@vitadentis.mx",
    external: true,
    icon: <InstagramIcon />,
  },
  {
    href: social.facebook,
    title: "Facebook",
    subtitle: "vitadentis.mx",
    external: true,
    icon: <FacebookIcon />,
  },
  {
    href: "/",
    title: "Sitio web",
    subtitle: "vitadentis.mx",
    icon: <WebIcon />,
  },
  {
    href: whatsappLink("Hola, quiero informes de una cita en Vita Dentis."),
    title: "WhatsApp",
    subtitle: phone.display,
    external: true,
    icon: <WhatsappIcon />,
  },
  {
    href: "/vitadentis.vcf",
    title: "Guardar contacto",
    subtitle: "Añadir en el teléfono",
    icon: <ContactIcon />,
  },
];

export default function RedesPage() {
  return (
    <>
      <main className="flex flex-1 flex-col items-center gap-4 px-4 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-6">
        <section className="w-full max-w-3xl rounded-[28px] bg-white px-5 py-8 shadow-[0_18px_50px_rgba(18,32,61,0.08)] sm:px-10 sm:py-12">
          <div className="mx-auto w-fit rounded-full p-1 shadow-[0_8px_24px_rgba(18,32,61,0.12)] ring-1 ring-line">
            <Image
              src="/marca/logo-circular.png"
              alt="Logotipo de VitaDentis"
              width={1023}
              height={1024}
              priority
              className="h-28 w-28 rounded-full object-cover sm:h-36 sm:w-36"
            />
          </div>
          <h1 className="mt-5 text-center font-display text-2xl font-extrabold text-navy sm:text-3xl">
            {brand.name}
          </h1>
          <p className="mt-1 text-center text-sm font-medium tracking-wide text-ink sm:text-base">
            Consultorio dental en Metepec
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {links.map((item) => (
              <li key={item.title} className={item.title === "Guardar contacto" ? "sm:col-span-2" : ""}>
                {item.href.startsWith("/") && !item.href.endsWith(".vcf") ? (
                  <Link href={item.href} className={linkClass}>
                    <LinkBody item={item} />
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    className={linkClass}
                    {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <LinkBody item={item} />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>
        <RedesAgenda />
      </main>
      <footer className="bg-navy px-5 py-4 text-center text-sm text-white/80">
        {brand.tagline}
      </footer>
    </>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
      <rect x="4" y="4" width="16" height="16" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
      <path
        fill="currentColor"
        d="M14.2 20v-6.1h2.1l.3-2.3h-2.4V10c0-.7.2-1.1 1.2-1.1h1.3V6.8c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.1-3.2 3.3v1.6H9.4v2.3h2.2V20h2.6Z"
      />
    </svg>
  );
}

function WebIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <circle cx="12" cy="12" r="8" />
      <path d="M4 12h16M12 4c2.2 2.4 3.3 5.1 3.3 8S14.2 17.6 12 20c-2.2-2.4-3.3-5.1-3.3-8S9.8 6.4 12 4Z" />
    </svg>
  );
}

function WhatsappIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
      <path
        fill="currentColor"
        d="M12 3.6a8.2 8.2 0 0 0-7 12.3L4.2 20.4l4.6-1.2A8.2 8.2 0 1 0 12 3.6Zm4.6 11.6c-.2.6-1.1 1-1.6 1.1-.4.1-.9.1-1.5-.1-.3-.1-.8-.3-1.4-.5-2.3-1-3.8-3.3-3.9-3.5-.1-.2-.9-1.2-.9-2.4s.6-1.7.8-1.9c.2-.2.4-.3.6-.3h.4c.1 0 .3 0 .5.4.2.5.6 1.6.7 1.7.1.1.1.3 0 .4-.1.2-.1.3-.2.4l-.3.4c-.1.1-.2.2-.1.4.1.2.6.9 1.2 1.5.8.7 1.5 1 1.8 1.1.2.1.3.1.5-.1.1-.1.6-.6.7-.9.1-.2.3-.2.5-.1.2.1 1.3.6 1.5.7.2.1.4.2.4.3 0 .1 0 .5-.2 1.1Z"
      />
    </svg>
  );
}

function ContactIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <circle cx="12" cy="9" r="2.6" />
      <path d="M7.2 17.2c.8-1.8 2.5-2.7 4.8-2.7s4 0.9 4.8 2.7" />
      <rect x="4" y="3.5" width="16" height="17" rx="3" />
    </svg>
  );
}
