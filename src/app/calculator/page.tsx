// app/calculator/page.tsx
import InputPanel from "./InputPanel";
import Summary from "./Summary";

export default function CalculatorPage() {
  return (
    <div className="max-w-2xl mx-auto p-6 space-y-4">
      <h1 className="text-xl font-bold">Multi-Part Calculator</h1>
      <InputPanel />
      <Summary />
    </div>
  );
}
