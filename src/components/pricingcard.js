const PricingCard = ({ plan }) => {
    return (<div className={`bg-white rounded-xl shadow-lg p-6 flex flex-col transform transition-transform hover:scale-105 ${plan.popular ? "border-2 border-indigo-500 scale-105" : ""}`}>
       {plan.popular && (
        <span className="bg-indigo-500 text-white text-xs px-2 py-1 rounded-full mb-2 self-start">
          Most Popular
        </span>
      )}
        <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
        <h3 className="text-2xl font-bold mb-4">{plan.price}</h3>
        <ul className="mb-4 space-y-1">
            {plan.features.map((feature, idx) => {
                <li key={idx} className="flex items-center">
                    <span className="mr-2 text-green-500" aria-hidden="true">✔</span> {feature}
                </li>
            })}
        </ul>
        <button className="w-full bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-800 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
            Get Started
        </button>
    </div>
    )
}
export default PricingCard;