import { useEffect, useState } from "react";
import {
  handleAddSupply,
  handleUpdateSupply,
  handleDeleteSupply,
  handleGetSupplies,
} from "../_lib/supplies-actions";
import Supply from "./Supply";
import CreateSupply from "./CreateSupply";
import Button from "./Button";
import { getSupplyLogs } from "../_lib/logs-service";
import { getSetting } from "../_lib/settings-service";

function Supplies({ suppliesUpdated }) {
  const [supplies, setSupplies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [recommendedUsages, setRecommendedUsages] = useState({});
  const [weeklyUsageCalculations, setWeeklyUsageCalculations] = useState(false);

  useEffect(() => {
    handleGetSupplies(setSupplies, setLoading);
  }, [suppliesUpdated]);

  useEffect(() => {
    async function fetchSettings() {
      const settingValue = await getSetting("weekly_usage_calculations");
      setWeeklyUsageCalculations(settingValue ?? false);
    }
    fetchSettings();
  }, []);

  useEffect(() => {
    async function fetchRecommendations() {
      const newRecommendedUsages = {};

      for (const supply of supplies) {
        const logs = await getSupplyLogs(supply.id);
        const weeklyUsage = calculateWeeklyUsage(logs);
        newRecommendedUsages[supply.id] = weeklyUsage;
      }

      setRecommendedUsages(newRecommendedUsages);
    }

    if (supplies.length > 0) {
      fetchRecommendations();
    }
  }, [supplies]);

  if (loading) return <p className="text-center text-gray-500">Loading...</p>;

  return (
    <div className="p-6 bg-gray-50 rounded-lg">
      <h1 className="text-3xl font-semibold text-gray-800 mb-6">
        Your Supplies
      </h1>

      <div className="flex justify-between items-center mb-6">
        <Button
          onClick={() => setShowModal(true)}
          className="bg-blue-500 hover:bg-blue-600 text-white font-medium px-6 py-3 rounded-lg"
        >
          Add New Supply
        </Button>
      </div>

      {showModal && (
        <CreateSupply
          onAddSupply={(newSupply) =>
            handleAddSupply(newSupply, setSupplies, setShowModal)
          }
          onCancel={() => setShowModal(false)}
        />
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {supplies.length > 0 ? (
          supplies.map((supply) => (
            <Supply
              key={supply.id}
              supply={supply}
              recommendedUsage={recommendedUsages[supply.id] || null}
              recommendedUsageEnabled={weeklyUsageCalculations || false}
              onUpdate={(id, updatedFields) =>
                handleUpdateSupply(id, updatedFields, setSupplies)
              }
              onDelete={(id) => handleDeleteSupply(id, setSupplies)}
            />
          ))
        ) : (
          <p className="text-center text-gray-600">
            No supplies found. Add some to get started.
          </p>
        )}
      </div>
    </div>
  );
}

function calculateWeeklyUsage(logs) {
  if (!logs || logs.length === 0) return -1;

  logs.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));

  const usageByWeek = {};
  let prevAmount = logs[0].amount;

  for (let i = 1; i < logs.length; i++) {
    const currentAmount = logs[i].amount;
    const weekStart = getWeekStart(new Date(logs[i].created_at));

    let dailyUsage = prevAmount - currentAmount;

    if (dailyUsage < 0) {
      dailyUsage = 0;
    }

    usageByWeek[weekStart] = (usageByWeek[weekStart] || 0) + dailyUsage;

    prevAmount = currentAmount;
  }

  const weeklyAmounts = Object.values(usageByWeek).reverse();
  console.log(weeklyAmounts.length);
  if (weeklyAmounts.length < 2) {
    return -1;
  }
  const lastFourWeeks = weeklyAmounts.slice(0, 4);

  if (lastFourWeeks.length === 0) return null;

  const totalUsage = lastFourWeeks.reduce((sum, value) => sum + value, 0);
  return Math.ceil(totalUsage / lastFourWeeks.length);
}

function getWeekStart(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - d.getDay());
  return d.toISOString().split("T")[0];
}

export default Supplies;
