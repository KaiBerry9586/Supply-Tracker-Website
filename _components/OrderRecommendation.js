"use client";
import { useEffect, useState } from "react";
import { handleGetSupplies } from "../_lib/supplies-actions";
import { getSetting } from "../_lib/settings-service";

function OrderRecommendation() {
  const [supplies, setSupplies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [recommendations, setRecommendations] = useState([]);
  const [orderRecommendation, setOrderRecommendation] = useState(false);

  useEffect(() => {
    async function fetchSettings() {
      const settingValue = await getSetting("order_recommendation");
      setOrderRecommendation(settingValue ?? false);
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

  useEffect(() => {
    async function generateRecommendations() {
      if (supplies.length === 0) return;

      const reorderTime = await getSetting("reorder_time");
      const safeguardWeeks = await getSetting("safeguard_weeks");

      const newRecommendations = supplies
        .filter((supply) => supply.current_stock <= supply.low_threshold)
        .map((supply) => {
          const daysLeft = supply.current_stock / (supply.weekly_usage / 7);
          const reorderBy = daysLeft - reorderTime;
          const stock_at_delivery =
            supply.current_stock - (supply.weekly_usage / 7) * reorderTime;
          const recommendedAmount =
            supply.weekly_usage * safeguardWeeks - stock_at_delivery;
          return {
            name: supply.name,
            reorderBy: calculateReorderDate(reorderBy),
            recommendedAmount: recommendedAmount > 0 ? recommendedAmount : 0,
          };
        });

      setRecommendations(newRecommendations);
    }

    generateRecommendations();
  }, [supplies]);

  function calculateReorderDate(reorderTime) {
    const today = new Date();
    today.setDate(today.getDate() + reorderTime);

    const options = { day: "numeric", month: "long", year: "numeric" };
    return today.toLocaleDateString("en-GB", options);
  }

  if (loading)
    return <div className="text-center text-gray-500 p-4">Loading...</div>;

  if (orderRecommendation === false) return;

  return (
    <div className="p-6 bg-white rounded-lg shadow-md max-w-4xl mx-auto border border-gray-300 space-x-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-8 text-center">
        Order Recommendations
      </h2>

      {recommendations.length > 0 ? (
        <div className="space-y-4">
          {recommendations.map((rec, index) => (
            <div
              key={index}
              className="bg-gray-100 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
            >
              <h3 className="text-xl font-medium text-gray-800 mb-4">
                {rec.name}
              </h3>

              <div className="space-y-2">
                <h4 className="text-lg font-semibold text-gray-800 inline">
                  Reorder By:
                </h4>{" "}
                <span className="text-gray-700">{rec.reorderBy}</span>
                <br />
                <h4 className="text-lg font-semibold text-gray-800 inline">
                  Recommended Amount:
                </h4>{" "}
                <span className="text-gray-700">{rec.recommendedAmount}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-600">
          All supplies are sufficient.
        </p>
      )}
    </div>
  );
}

export default OrderRecommendation;
