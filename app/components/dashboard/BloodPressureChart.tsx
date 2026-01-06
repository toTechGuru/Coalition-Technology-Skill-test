"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import type { DiagnosisPoint } from "@/lib/types";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
);

export function BloodPressureChart({ points }: { points: DiagnosisPoint[] }) {
  const labels = points.map((p) => p.label);
  const data = {
    labels,
    datasets: [
      {
        label: "Systolic",
        data: points.map((p) => p.systolic),
        borderColor: "#E76FB7",
        backgroundColor: "rgba(231, 111, 183, 0.2)",
        pointBackgroundColor: "#E76FB7",
        pointRadius: 3,
        borderWidth: 2,
        tension: 0.35,
      },
      {
        label: "Diastolic",
        data: points.map((p) => p.diastolic),
        borderColor: "#7A6AF2",
        backgroundColor: "rgba(122, 106, 242, 0.18)",
        pointBackgroundColor: "#7A6AF2",
        pointRadius: 3,
        borderWidth: 2,
        tension: 0.35,
      },
    ],
  };

  return (
    <Line
      data={data}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { mode: "index", intersect: false },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: "rgba(0,0,0,0.55)", maxRotation: 0 },
          },
          y: {
            suggestedMin: 60,
            suggestedMax: 180,
            ticks: { color: "rgba(0,0,0,0.45)" },
            grid: { color: "rgba(0,0,0,0.06)" },
          },
        },
      }}
    />
  );
}


