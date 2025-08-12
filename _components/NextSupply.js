"use client";
import { useEffect, useState } from "react";
import { handleGetSupplies } from "../_lib/supplies-actions";
import { getSetting } from "../_lib/settings-service";
import InfoButton from "./InfoButton";

function NextSupply() {
  const [supplies, setSupplies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [nextCritical, setNextCritical] = useState(null);
  const [criticalSupply, setCriticalSupply] = useState(false);

  useEffect(() => {
    async function fetchSettings() {
      const settingValue = await getSetting("critical_supply");
      setCriticalSupply(settingValue ?? false);
    }
    fetchSettings();
  }, []);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      await handleGetSupplies(setSupplies, setLoading);
    }
    fetchData();
  }, []);

  const calculateDays = (currentStock, weeklyUsage) => {
    return currentStock / (weeklyUsage / 7);
  };

  useEffect(() => {
    if (supplies.length === 0) return;

    let soonestDepletingSupply = null;

    supplies.forEach((supply) => {
      if (supply.weekly_usage <= 0) return;

      let daysToDepletion = calculateDays(
        supply.current_stock,
        supply.weekly_usage
      );
      let depletionDate = new Date();
      depletionDate.setDate(
        depletionDate.getDate() + Math.ceil(daysToDepletion)
      );

      const supplyInfo = {
        name: supply.name,
        depletionDate,
        daysLeft: Math.ceil(daysToDepletion),
        status: "green",
      };

      if (supply.current_stock < supply.low_threshold) {
        supplyInfo.status = "red";
      } else if (
        supply.current_stock <
        supply.low_threshold + supply.weekly_usage
      ) {
        supplyInfo.status = "yellow";
      }

      if (
        !soonestDepletingSupply ||
        supplyInfo.daysLeft < soonestDepletingSupply.daysLeft
      ) {
        soonestDepletingSupply = supplyInfo;
      }
    });

    setNextCritical(soonestDepletingSupply);
  }, [supplies]);

  if (loading) return <p className="text-center text-gray-500">Loading...</p>;
  if (criticalSupply === false) return;

  return (
    <div className="relative p-6 bg-white border border-gray-300 rounded-lg shadow-md flex flex-col md:flex-row items-center md:items-start gap-10">
      <div className="absolute top-2 right-2">
        <InfoButton
          title="Next Critical Supply Info"
          content={
            <>
              🟢 <strong>Green:</strong> Supply is sufficient. <br />
              🟡 <strong>Yellow:</strong> Supply is getting low, consider
              reordering soon. <br />
              🔴 <strong>Red:</strong> Supply is below the threshold and needs
              immediate attention. <br />
              The number inside the circle shows how many days until the supply
              runs out.
              <br />
            </>
          }
        />
      </div>
      <div className="flex justify-center md:justify-start">
        {nextCritical ? (
          <div
            className={`w-24 h-24 flex items-center justify-center text-white font-bold text-2xl rounded-full shadow-md ${
              nextCritical.status === "red"
                ? "bg-red-500"
                : nextCritical.status === "yellow"
                ? "bg-yellow-500"
                : "bg-green-500"
            }`}
          >
            {nextCritical.daysLeft} days
          </div>
        ) : (
          <div className="w-20 h-20 flex items-center justify-center bg-green-500 text-white font-bold text-2xl rounded-full shadow-md">
            ✔️
          </div>
        )}
      </div>

      <div className="w-full md:w-auto text-center md:text-left">
        <h2 className="text-2xl font-semibold text-gray-900">
          Next Supply to Run Out
        </h2>
        {nextCritical ? (
          <div className="mt-2">
            <h3 className="text-lg font-semibold text-gray-800 inline">
              Supply:
            </h3>{" "}
            <span className="text-gray-700">{nextCritical.name}</span>
            <br />
            <h3 className="text-lg font-semibold text-gray-800 inline">
              Will run out by:
            </h3>{" "}
            <span className="text-gray-700">
              {nextCritical.depletionDate.toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
            <br />
            <span
              className={`${
                nextCritical.status === "red"
                  ? "text-red-600"
                  : nextCritical.status === "yellow"
                  ? "text-yellow-600"
                  : "text-green-600"
              }`}
            >
              {nextCritical.status === "red"
                ? "This supply is below its threshold."
                : nextCritical.status === "yellow"
                ? "This supply is getting low."
                : "This supply is sufficient."}
            </span>
          </div>
        ) : (
          <p className="text-green-600 mt-2">
            All supplies have sufficient stock.
          </p>
        )}
      </div>
    </div>
  );
}

export default NextSupply;
