import AuthWrapper from "../_components/AuthWrapper";
import ConditionalSettings from "../_components/ConditionalSettings";
import DeleteAccountButton from "../_components/DeleteAccountButton";
import SettingItem from "../_components/SettingItem";
import TextSizeSlider from "../_components/TextSizeSlider";

function page() {
  return (
    <AuthWrapper>
      <div className="text-black p-4">
        <h1 className="text-2xl font-bold text-center">Settings</h1>

        <div className="max-w-md mx-auto space-y-4 mt-4">
          <ConditionalSettings
            settingKey="weekly_usage_calculations"
            text="Weekly Usage Calculations"
          />
          <ConditionalSettings
            settingKey="critical_supply"
            text="Next Critical Supply Calculations"
          />
          <ConditionalSettings
            settingKey="order_recommendation"
            text="Order Recommendation Calculations"
          />
          <SettingItem
            settingKey="reorder_time"
            label="Time to Reorder"
            description="Enter the number of days it takes to receive your medical supplies after ordering them."
          />
          <SettingItem
            settingKey="safeguard_weeks"
            label="Safeguard Weeks"
            description="Enter the number of weeks of extra supply you want to keep as a safeguard."
          />
          <TextSizeSlider />
          <DeleteAccountButton />
        </div>
      </div>
    </AuthWrapper>
  );
}

export default page;
