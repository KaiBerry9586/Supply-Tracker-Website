function BoxContainer({ icon, title, content }) {
  return (
    <div className="bg-gray-100 rounded-lg shadow-md p-6 flex flex-col items-center justify-center text-center hover:shadow-lg transition-shadow duration-200 ">
      <div className="text-4xl mb-2 text-green-500">{icon}</div>
      <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
      <p className="text-sm text-gray-600 mt-2">{content}</p>
    </div>
  );
}

export default BoxContainer;
