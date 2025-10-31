import PricingCard from "./pricingcard";
const pricingPlans = [
    {
        id: 1,
        name: "Basic",
        price: "$10/mo",
        features: ["1 project", "Email support", "Community access"],
    },
    {
        id: 2,
        name: "Pro",
        price: "$25/mo",
        popular: true,
        features: ["10 projects", "Priority email support", "Team access"],
    },
    {
        id: 3,
        name: "Enterprise",
        price: "$60/mo",
        features: ["Unlimited projects", "Phone & chat support", "Advanced analytics"],
    },
];

const PricingPage = () => {
    return (
        <div className="max-w-6xl mx-auto px-4 py-16">
            <h2 className="text-center text-3xl font-bold mb-4">
                Choose Your Plan
            </h2>
            <p className="text-center text-gray-600 mb-12">
                Flexible pricing for every team
            </p>
            <div className="grid gap-6 lg:grid-cols-3 md:grid-cols-1 grid-cols-1">
                {pricingPlans.map(plan => {
                    return <PricingCard plan={plan} />
                })}
            </div>
        </div>
    )
}
export default PricingPage;