function StatCard({
  title,
  value,
  icon: Icon,
  color,
  description
}) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition">

      <div className="flex justify-between items-center">

        <div>

          <p className="text-gray-500 text-sm">
            {title}
          </p>

          <h2 className={`text-4xl font-bold mt-2 ${color}`}>
            {value}
          </h2>

          <p className="text-xs text-gray-400 mt-2">
            {description}
          </p>

        </div>

        <Icon
          size={42}
          className={color}
        />

      </div>

    </div>
  );
}

export default StatCard;