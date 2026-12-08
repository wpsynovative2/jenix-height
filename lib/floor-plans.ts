import type { StaticImageData } from "next/image";

import typicalPlan from "@/public/images/plans/typical.webp";
import option02Plan from "@/public/images/plans/option-02.webp";
import option03Plan from "@/public/images/plans/option-03.webp";
import option04Plan from "@/public/images/plans/option-04.webp";
import iso01 from "@/public/images/iso/unit-01.webp";
import iso02 from "@/public/images/iso/unit-02.webp";
import iso03 from "@/public/images/iso/unit-03.webp";
import iso04 from "@/public/images/iso/unit-04.webp";

/**
 * Unit outlines are drawn in a 1600 × 800 space that matches the 2:1 plan
 * images, so the same coordinates work at any rendered size.
 */
export const PLAN_VIEWBOX = { width: 1600, height: 800 };

// The floor divides into five blocks; each layout option groups them differently.
const BLOCK = {
  /** top-left: typical unit 3 */
  A: "105,97 555,97 555,345 125,345 125,285 105,285",
  /** bottom-left: typical unit 4 */
  B: "290,345 558,345 558,700 470,700 470,728 215,728 215,500 290,500",
  /** top-centre living + kitchen of typical unit 2 */
  C: "555,97 893,97 893,315 750,315 750,292 555,292",
  /** top-right: typical unit 1 */
  E: "1065,97 1480,97 1480,282 1385,282 1385,385 1222,385 1222,410 1068,410 1068,315 1065,315",
  /** A + C */
  AC: "105,97 893,97 893,315 750,315 750,292 555,292 555,345 125,345 125,285 105,285",
  /** C + bedroom of typical unit 2 */
  CD: "555,97 1065,97 1065,315 750,315 750,292 555,292",
  /** E + bedroom of typical unit 2 */
  ED: "893,97 1480,97 1480,282 1385,282 1385,385 1222,385 1222,410 1068,410 1068,315 893,315",
  /** A + B */
  AB: "105,97 555,97 555,345 558,345 558,700 470,700 470,728 215,728 215,500 290,500 290,345 125,345 125,285 105,285",
} as const;

export type Room = { name: string; size: string };

export type Unit = {
  no: string;
  type: "Studio" | "1 BHK" | "2 BHK" | "1+1 Jodi";
  /** value for the enquiry form's configuration field */
  configuration: string;
  carpet: number;
  rooms: Room[];
  points: string;
  badge: { x: number; y: number };
  iso?: { image: StaticImageData; label: string };
};

export type PlanOption = {
  id: string;
  name: string;
  mix: string;
  image: StaticImageData;
  units: Unit[];
};

const ISO = {
  "01": { image: iso01, label: "Unit 01" },
  "02": { image: iso02, label: "Unit 02" },
  "03": { image: iso03, label: "Unit 03" },
  "04": { image: iso04, label: "Unit 04" },
};

const r = (name: string, size: string): Room => ({ name, size });

export const PLAN_OPTIONS: PlanOption[] = [
  {
    id: "typical",
    name: "Typical floor",
    mix: "Four 1 BHK homes",
    image: typicalPlan,
    units: [
      {
        no: "01",
        type: "1 BHK",
        configuration: "1 BHK",
        carpet: 424,
        rooms: [r("Living", "8′10″ × 19′7″"), r("Kitchen", "7′3″ × 7′2″"), r("Bedroom", "8′9″ × 10′2″"), r("Toilet", "3′7″ × 7′0″"), r("Toilet", "5′11″ × 4′0″")],
        points: BLOCK.E,
        badge: { x: 1275, y: 205 },
        iso: ISO["01"],
      },
      {
        no: "02",
        type: "1 BHK",
        configuration: "1 BHK",
        carpet: 407,
        rooms: [r("Living", "12′5″ × 11′6″"), r("Kitchen", "8′8″ × 6′3″"), r("Bedroom", "11′4″ × 9′7″"), r("Toilet", "6′7″ × 3′7″"), r("Toilet", "9′10″ × 3′7″")],
        points: BLOCK.CD,
        badge: { x: 810, y: 200 },
        iso: ISO["02"],
      },
      {
        no: "03",
        type: "1 BHK",
        configuration: "1 BHK",
        carpet: 415,
        rooms: [r("Living", "9′8″ × 15′1″"), r("Kitchen", "7′0″ × 7′9″"), r("Bedroom", "11′6″ × 11′0″"), r("Toilet", "6′9″ × 3′9″"), r("Toilet", "6′8″ × 3′9″")],
        points: BLOCK.A,
        badge: { x: 330, y: 230 },
        iso: ISO["03"],
      },
      {
        no: "04",
        type: "1 BHK",
        configuration: "1 BHK",
        carpet: 428,
        rooms: [r("Living", "17′1″ × 9′8″"), r("Kitchen", "6′0″ × 9′4″"), r("Bedroom", "10′4″ × 8′10″"), r("Toilet", "7′0″ × 3′7″"), r("Toilet", "3′7″ × 7′9″")],
        points: BLOCK.B,
        badge: { x: 420, y: 590 },
        iso: ISO["04"],
      },
    ],
  },
  {
    id: "option-02",
    name: "Option 02",
    mix: "Two 2 BHK homes and a 1 BHK",
    image: option02Plan,
    units: [
      {
        no: "01",
        type: "2 BHK",
        configuration: "2 BHK",
        carpet: 575,
        rooms: [r("Living and dining", "8′10″ × 19′7″"), r("Kitchen", "7′3″ × 7′2″"), r("Bedroom", "11′4″ × 9′7″"), r("Bedroom", "8′9″ × 10′2″"), r("Toilet", "9′10″ × 3′7″"), r("Toilet", "6′11″ × 3′7″"), r("Toilet", "5′11″ × 4′0″")],
        points: BLOCK.ED,
        badge: { x: 1150, y: 205 },
      },
      {
        no: "02",
        type: "2 BHK",
        configuration: "2 BHK",
        carpet: 675,
        rooms: [r("Living and dining", "22′5″ × 11′6″"), r("Kitchen", "6′11″ × 7′9″"), r("Bedroom", "11′6″ × 11′0″"), r("Bedroom", "8′8″ × 9′7″"), r("Toilet", "6′9″ × 3′9″"), r("Toilet", "6′8″ × 3′9″"), r("Toilet", "6′7″ × 3′7″")],
        points: BLOCK.AC,
        badge: { x: 470, y: 230 },
      },
      {
        no: "03",
        type: "1 BHK",
        configuration: "1 BHK",
        carpet: 428,
        rooms: [r("Living and dining", "17′1″ × 9′8″"), r("Kitchen", "5′11″ × 9′4″"), r("Bedroom", "10′4″ × 8′10″"), r("Toilet", "7′0″ × 3′7″"), r("Toilet", "3′7″ × 7′9″")],
        points: BLOCK.B,
        badge: { x: 420, y: 590 },
        iso: ISO["04"],
      },
    ],
  },
  {
    id: "option-03",
    name: "Option 03",
    mix: "A 1+1 Jodi flat and two 1 BHK homes",
    image: option03Plan,
    units: [
      {
        no: "01",
        type: "1 BHK",
        configuration: "1 BHK",
        carpet: 424,
        rooms: [r("Living and dining", "8′10″ × 19′7″"), r("Kitchen", "7′3″ × 7′2″"), r("Bedroom", "8′9″ × 10′2″"), r("Toilet", "6′11″ × 3′7″"), r("Toilet", "5′11″ × 4′0″")],
        points: BLOCK.E,
        badge: { x: 1275, y: 205 },
        iso: ISO["01"],
      },
      {
        no: "02",
        type: "1 BHK",
        configuration: "1 BHK",
        carpet: 407,
        rooms: [r("Living and dining", "12′5″ × 11′6″"), r("Kitchen", "8′8″ × 6′3″"), r("Bedroom", "11′4″ × 9′7″"), r("Toilet", "6′7″ × 3′7″"), r("Toilet", "9′10″ × 3′7″")],
        points: BLOCK.CD,
        badge: { x: 810, y: 200 },
        iso: ISO["02"],
      },
      {
        no: "03",
        type: "1+1 Jodi",
        configuration: "1+1 Jodi",
        carpet: 847,
        rooms: [r("Living and dining", "10′1″ × 13′3″"), r("Kitchen (avg.)", "9′10″ × 9′4″"), r("Bedroom", "16′1″ × 11′0″"), r("Bedroom", "12′4″ × 7′9″"), r("Bedroom", "10′4″ × 8′10″"), r("Toilet", "6′9″ × 3′9″"), r("Toilet", "6′8″ × 3′9″"), r("Toilet", "7′0″ × 3′7″")],
        points: BLOCK.AB,
        badge: { x: 390, y: 470 },
      },
    ],
  },
  {
    id: "option-04",
    name: "Option 04",
    mix: "A 2 BHK, a studio and two 1 BHK homes",
    image: option04Plan,
    units: [
      {
        no: "01",
        type: "2 BHK",
        configuration: "2 BHK",
        carpet: 575,
        rooms: [r("Living and dining", "8′10″ × 19′7″"), r("Kitchen", "7′3″ × 7′2″"), r("Bedroom", "11′4″ × 9′7″"), r("Bedroom", "8′9″ × 10′2″"), r("Toilet", "9′10″ × 3′7″"), r("Toilet", "6′11″ × 3′7″"), r("Toilet", "5′11″ × 4′0″")],
        points: BLOCK.ED,
        badge: { x: 1150, y: 205 },
      },
      {
        no: "02",
        type: "Studio",
        configuration: "Studio (1 RK)",
        carpet: 257,
        rooms: [r("Living and dining", "12′5″ × 11′6″"), r("Kitchen", "8′8″ × 6′3″"), r("Toilet", "6′7″ × 3′7″")],
        points: BLOCK.C,
        badge: { x: 690, y: 200 },
      },
      {
        no: "03",
        type: "1 BHK",
        configuration: "1 BHK",
        carpet: 415,
        rooms: [r("Living and dining", "9′8″ × 15′1″"), r("Kitchen", "6′11″ × 7′9″"), r("Bedroom", "11′6″ × 11′0″"), r("Toilet", "6′9″ × 3′9″"), r("Toilet", "6′8″ × 3′9″")],
        points: BLOCK.A,
        badge: { x: 330, y: 230 },
        iso: ISO["03"],
      },
      {
        no: "04",
        type: "1 BHK",
        configuration: "1 BHK",
        carpet: 428,
        rooms: [r("Living and dining", "17′1″ × 9′8″"), r("Kitchen", "5′11″ × 9′4″"), r("Bedroom", "10′4″ × 8′10″"), r("Toilet", "7′0″ × 3′7″"), r("Toilet", "3′7″ × 7′9″")],
        points: BLOCK.B,
        badge: { x: 420, y: 590 },
        iso: ISO["04"],
      },
    ],
  },
];

export const ISO_VIEWS = [
  { ...ISO["01"], area: 424 },
  { ...ISO["02"], area: 407 },
  { ...ISO["03"], area: 415 },
  { ...ISO["04"], area: 428 },
];
