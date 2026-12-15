import weathergenApp from "../../../assets/images/projects/weathergen/app-en.jpg";
import weathergenArchitecture from "../../../assets/images/projects/weathergen/architecture.jpg";
import nightE from "../../../assets/images/projects/weathergen/day-to-night-e.jpg";
import nightSource from "../../../assets/images/projects/weathergen/day-to-night-source.jpg";
import fogE from "../../../assets/images/projects/weathergen/fog-e.jpg";
import weathergenLanding from "../../../assets/images/projects/weathergen/landing-en.jpg";
import rainE from "../../../assets/images/projects/weathergen/rain-e.jpg";
import rainSource from "../../../assets/images/projects/weathergen/rain-source.jpg";
import snowE from "../../../assets/images/projects/weathergen/snow-e.jpg";

import type { ProjectContent } from "../../types";

export default {
  title: "WeatherGen",
  theme: "light",
  tags: ["python", "pytorch", "react"],
  live: "https://weathergen.vercel.app/",
  source: "https://github.com/trxuanbac/weather-diffusion",
  description:
    "Controllable weather generator for labeled driving images (BDD100K). It turns clear-day photos into rain, fog, snow, dusk or night while keeping every bounding box valid, so the original labels can be reused without editing.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: weathergenLanding,
        alt: "WeatherGen landing page",
        caption: "WeatherGen web app: clear day to any weather, with the label boxes kept in place.",
      },
    },
    {
      type: "gallery",
      props: {
        eyebrow: "Result proof",
        title: "Same scene, new weather, same labels",
        description:
          "Each generated image is checked against the original BDD100K boxes. The outlined boxes below are the original labels drawn on the generated image.",
        items: [
          {
            src: rainSource,
            alt: "Original clear-day BDD100K driving photo",
            caption: "Source: a clear-day BDD100K photo with its original labels.",
          },
          {
            src: rainE,
            alt: "Generated rain version with the original boxes",
            caption: "Heavy rain: wet road and rain streaks, every car and sign still inside its box.",
          },
          {
            src: snowE,
            alt: "Generated snow version with the original boxes",
            caption: "Snow: snow cover and flakes added by physics, objects do not move.",
          },
          {
            src: fogE,
            alt: "Generated fog version with the original boxes",
            caption: "Fog: depth-based Koschmieder fog, far objects fade realistically.",
          },
          {
            src: nightSource,
            alt: "Original daytime photo before day-to-night",
            caption: "Source for day-to-night.",
          },
          {
            src: nightE,
            alt: "Generated night version with the original boxes",
            caption: "Night: the same street relit for night, labels unchanged.",
          },
        ],
      },
    },
    {
      type: "gallery",
      props: {
        eyebrow: "System proof",
        title: "Pipeline, app and verification",
        description:
          "Diffusion runs on a Modal T4 GPU behind a FastAPI job API; the React app shows every step and sends results to a human review queue.",
        items: [
          {
            src: weathergenArchitecture,
            alt: "WeatherGen system architecture diagram",
            caption:
              "Architecture: React app on Vercel, FastAPI + diffusion pipeline on Modal, YOLO/OpenCLIP label and weather check.",
          },
          {
            src: weathergenApp,
            alt: "WeatherGen single image studio",
            caption:
              "Studio: weather and time-of-day chips, fine-tune sliders, seed, before/after view, batch mode and review queue.",
          },
        ],
      },
    },
    {
      type: "text",
      props: {
        title: "Overview",
        text: "Object detectors for self-driving have few rainy, foggy, snowy and night images, and labeling new ones by hand is slow. WeatherGen takes clear-day images that are already labeled and changes only the light and weather, never the geometry, then measures that the labels still hold. Four approaches (A-D) were compared on Kaggle T4; D was chosen and extended with a detail-restoration step into implementation E.",
      },
    },
    {
      type: "list",
      props: {
        title: "Highlights",
        size: "lg",
        items: [
          "My focus: the generation pipeline (implementation E: restoring source edges, signs and lights inside label boxes), the D/E benchmark notebook on Kaggle T4, and night-to-day experiments (variants F/G, night flare cleanup, CLIP-KID scoring).",
          "90.4% of objects kept in place (+11.7 points vs D) and 79.4% of small, far objects kept (+28.9 points), measured on 50 BDD100K images across 12 weather and light conditions with an independent YOLO11m.",
          "Rejected images dropped from 16/50 to 5/50; about 83 usable labeled images per hour on one T4 GPU (measured on D).",
          "Every result carries metadata of what ran (prompt, strength, pinned boxes, models) so it can be reproduced.",
        ],
      },
    },
    {
      type: "list",
      props: {
        title: "Tech Stack",
        size: "lg",
        items: [
          "Generation: PyTorch, Diffusers, Stable Diffusion 1.5 (Realistic Vision 5.1) with Canny, Depth and Tile ControlNets, box pinning during denoising.",
          "Scene understanding: Depth Anything V2 for depth and fog distance, SegFormer masks for sky, road, lights and snow cover.",
          "Physics: Koschmieder fog, rain streaks, wet road and snowflakes applied after diffusion so objects cannot move.",
          "Verification: YOLO11 + Hungarian matching (kept / lost / new boxes), OpenCLIP weather check, edge SSIM, pass / review / reject rule.",
          "Backend and ops: FastAPI job API on Modal (GPU T4), GitHub Actions CI/CD, Kaggle notebooks for benchmarks.",
          "Frontend: React 19, TypeScript, Vite, English/Vietnamese UI, deployed on Vercel.",
        ],
      },
    },
    {
      type: "list",
      props: {
        title: "Features",
        size: "lg",
        items: [
          "Single image: pick weather and time of day, fine-tune clouds, rain, fog, wetness and snow, watch each step (depth, edges, prompt, diffusion preview).",
          "Paste or import BDD100K labels; they are drawn on the before image and checked on the result.",
          "Batch mode: up to 200 photos x weathers x times of day, live pass / review / reject counts, ZIP export with results.csv.",
          "Review queue: keep, fix labels, regenerate or drop each image; decisions exported as decisions.csv.",
          "Technical report page with the benchmark, per-condition results and limits.",
        ],
      },
    },
    {
      type: "text",
      props: {
        title: "Result",
        text: "Clear-day to bad-weather conditions keep 82-100% of objects. Night-to-day is the hardest direction (about 70%) and remains open research; it is the focus of my F/G experiments.",
      },
    },
  ],
} as const satisfies ProjectContent;
