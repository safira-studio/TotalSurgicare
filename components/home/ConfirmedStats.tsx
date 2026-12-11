// The only numbers the team has confirmed. Static on purpose: an animated
// counter shows "0" to anyone who reads the page before it runs.
const stats = [
  { value: "200+", label: "surgeries coordinated" },
  { value: "8", label: "partner hospitals" },
  { value: "Pune & Mumbai", label: "cities served" },
];

const ConfirmedStats = () => (
  <dl className="flex flex-wrap justify-between gap-4">
    {stats.map((stat) => (
      <div key={stat.label} className="flex flex-col">
        <dt className="order-2 text-xs md:text-sm text-gray-600">
          {stat.label}
        </dt>
        <dd className="text-xl lg:text-2xl font-semibold text-clinic-dark">
          {stat.value}
        </dd>
      </div>
    ))}
  </dl>
);

export default ConfirmedStats;
