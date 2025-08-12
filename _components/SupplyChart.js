"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { handleGetSupplyLogs } from "../_lib/logs-actions";
import { useEffect, useState } from "react";

function SupplyChart({ supplyId }) {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    if (supplyId) {
      handleGetSupplyLogs(supplyId, setChartData);
    }
  }, [supplyId]);

  return (
    <div className="flex justify-center w-full">
      <AreaChart data={chartData} height={400} width={600}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" interval={0} angle={-30} textAnchor="end" />
        <YAxis />
        <Tooltip />
        <Area
          dataKey="stockHistory"
          type="monotone"
          stroke="blue"
          fill="gray"
        />
      </AreaChart>
    </div>
  );
}

export default SupplyChart;
