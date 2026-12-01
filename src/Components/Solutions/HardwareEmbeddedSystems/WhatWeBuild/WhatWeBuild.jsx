/* =========================================================
   HARDWARE EMBEDDED SYSTEMS — "What We Build"
   This section's text and settings; the layout comes from
   Common/Sections/ServiceOfferings.
========================================================= */

import ServiceOfferings from "../../../Common/Sections/ServiceOfferings/ServiceOfferings.jsx";
import { Radar, Cpu, Code2, Wifi } from "lucide-react";

const OFFERINGS = [
  {
    id: "sensing",
    Icon: Radar,
    title: "Sensors & Sensing",
    points: ["Temperature, motion, distance, light, water quality", "Sensor selection", "Signal conditioning and calibration"],
  },
  {
    id: "control",
    Icon: Cpu,
    title: "Embedded Control",
    points: ["Microcontroller-based systems", "ESP32, STM32, Arduino", "Circuit, power and components designed together"],
  },
  {
    id: "firmware",
    Icon: Code2,
    title: "Firmware",
    points: ["Inputs, timing and control logic", "Tested on the actual device", "Behaves the same way every time"],
  },
  {
    id: "iot",
    Icon: Wifi,
    title: "IoT & Cloud",
    points: ["Wi-Fi and Bluetooth connectivity", "Motors, displays and alerts", "Data to dashboards and apps"],
  },
];

export default function WhatWeBuild() {
  return (
    <ServiceOfferings
      id="hardware-build"
      eyebrow="What We Build"
      title="The Brain Inside"
      typed={["Your Device", "Your Product"]}
      lead="Sensors to read the world, a controller to decide, firmware to run it and a connection to share the results."
      topic="Hardware & Embedded Systems"
      items={OFFERINGS}
    />
  );
}
