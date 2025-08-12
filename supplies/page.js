import AuthWrapper from "../_components/AuthWrapper";
import SupplyAndProfileProvider from "../_components/SupplyAndProfileProvider";

function page() {
  return (
    <AuthWrapper>
      <div className="text-black">
        <SupplyAndProfileProvider />
      </div>
    </AuthWrapper>
  );
}

export default page;
