"use client";

import { useEffect, useState } from "react";
import { Marquee } from "@/components/ui/marquee";

type Logo = {
  title: string;
  file: string;
  size: string;
  preserveColors?: boolean;
};

const localLogoPath = "/assets/marquee%20logos/";

const logos: Logo[] = [
  { title: "Java", file: "java%20logo.png", size: "h-10 w-28" },
  { title: "Python", file: "Python%20logo.png", size: "h-10 w-28" },
  { title: "C", file: "C%20logo.png", size: "h-10 w-10" },
  { title: "C++", file: "C%2B%2B%20logo.png", size: "h-10 w-10" },
  { title: "JavaScript", file: "js%20logo.png?v=3", size: "h-10 w-10", preserveColors: true },
  { title: "TypeScript", file: "ts%20logo.png", size: "h-10 w-10" },
  { title: "React", file: "react%20logo.png", size: "h-20 w-20" },
  { title: "Next.js", file: "Next.js%20Logo.png", size: "h-10 w-28" },
  { title: "Vite", file: "vite%20logo.png", size: "h-10 w-10" },
  { title: "Tailwind CSS", file: "Tailwind%20CSS%20Logo.png", size: "h-10 w-40" },
  { title: "Node.js", file: "node%20js%20logo.png", size: "h-10 w-32" },
  { title: "Express", file: "express%20logo.png", size: "h-10 w-28" },
  { title: "FastAPI", file: "FastAPI%20Logo.png", size: "h-10 w-32" },
  { title: "REST APIs", file: "Rest%20api%20logo.png", size: "h-10 w-32" },
  { title: "MongoDB", file: "MongoDB%20Logo.png", size: "h-10 w-40" },
  { title: "MySQL", file: "mysql.png", size: "h-10 w-24" },
  { title: "Groq", file: "Groq%20Logo.png", size: "h-10 w-24" },
  { title: "Google Gemini", file: "Google%20Gemini%20Logo.png", size: "h-10 w-36" },
  { title: "Git", file: "git%20logo.png", size: "h-20 w-20" },
  { title: "GitHub", file: "GitHub%20Logo.png", size: "h-20 w-20" },
  { title: "Vercel", file: "Vercel%20Logo.png", size: "h-20 w-20" },
];

function LogoImage({ logo }: { logo: Logo }) {
  const source = `${localLogoPath}${logo.file}`;
  const [processedSource, setProcessedSource] = useState(source);

  useEffect(() => {
    let cancelled = false;
    const image = new Image();

    image.onload = () => {
      const processImage = () => {
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context) return;

      context.drawImage(image, 0, 0);
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height);

      for (let index = 0; index < pixels.data.length; index += 4) {
        const red = pixels.data[index];
        const green = pixels.data[index + 1];
        const blue = pixels.data[index + 2];
        const spread = Math.max(red, green, blue) - Math.min(red, green, blue);
        const lightBackground = red > 200 && green > 200 && blue > 200 && spread < 24;
        const darkArtwork = red < 90 && green < 90 && blue < 90 && spread < 24;

        if (lightBackground) {
          pixels.data[index + 3] = 0;
        } else if (darkArtwork && !logo.preserveColors) {
          pixels.data[index] = 255;
          pixels.data[index + 1] = 255;
          pixels.data[index + 2] = 255;
        }
      }

      context.putImageData(pixels, 0, 0);
      let minX = canvas.width;
      let minY = canvas.height;
      let maxX = -1;
      let maxY = -1;

      for (let y = 0; y < canvas.height; y += 1) {
        for (let x = 0; x < canvas.width; x += 1) {
          if (pixels.data[(y * canvas.width + x) * 4 + 3] > 12) {
            minX = Math.min(minX, x);
            minY = Math.min(minY, y);
            maxX = Math.max(maxX, x);
            maxY = Math.max(maxY, y);
          }
        }
      }

      if (maxX < minX || maxY < minY) return;

      const cropped = document.createElement("canvas");
      cropped.width = maxX - minX + 1;
      cropped.height = maxY - minY + 1;
      const croppedContext = cropped.getContext("2d");
      if (!croppedContext) return;

      croppedContext.drawImage(
        canvas,
        minX,
        minY,
        cropped.width,
        cropped.height,
        0,
        0,
        cropped.width,
        cropped.height,
      );

      if (!cancelled) setProcessedSource(cropped.toDataURL("image/png"));
      };

      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(processImage, { timeout: 1200 });
      } else {
        setTimeout(processImage, 0);
      }
    };

    image.src = source;
    return () => {
      cancelled = true;
    };
  }, [logo.preserveColors, source]);

  return (
    <span
      className={`${logo.size} block shrink-0 bg-contain bg-center bg-no-repeat`}
      style={{ backgroundImage: `url(${processedSource})` }}
      role="img"
      aria-label={logo.title}
    />
  );
}

function BrandLogo({ logo }: { logo: Logo }) {
  return (
    <div className="mx-3 flex h-16 w-[180px] shrink-0 items-center justify-center sm:mx-5 sm:w-[200px]" title={logo.title}>
      <LogoImage logo={logo} />
    </div>
  );
}

export default function TechMarquee() {
  return (
    <div aria-label="Technology logos" className="w-full overflow-hidden text-white">
      <Marquee speed={35} pauseOnHover>
        {logos.map((logo) => (
          <BrandLogo key={logo.title} logo={logo} />
        ))}
      </Marquee>
    </div>
  );
}
