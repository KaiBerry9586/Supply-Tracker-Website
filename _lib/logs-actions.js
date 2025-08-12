import { getSupplyLogs } from "../_lib/logs-service";

export async function handleGetSupplyLogs(supplyId, setChartData) {
  const data = await getSupplyLogs(supplyId);

  const formattedData = data.map((log) => ({
    date: new Date(log.created_at).toLocaleDateString("en-GB"),
    stockHistory: log.amount,
  }));

  setChartData(formattedData);
}
