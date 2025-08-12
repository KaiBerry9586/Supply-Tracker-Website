import AuthWrapper from "./_components/AuthWrapper";
import Chatbot from "./_components/Chatbot";
import NextSupply from "./_components/NextSupply";
import OrderRecommendation from "./_components/OrderRecommendation";

export const metadata = { title: "Home" };

export default async function Page() {
  return (
    <AuthWrapper>
      <div className="h-full w-full flex flex-col items-center p-10">
        <div className="w-full max-w-screen-2xl space-y-6">
          <div className="bg-white shadow-md rounded-lg p-6">
            <Chatbot />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <NextSupply />
            </div>
            <div>
              <OrderRecommendation />
            </div>
          </div>
        </div>
      </div>
    </AuthWrapper>
  );
}
