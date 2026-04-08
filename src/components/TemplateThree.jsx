export default function TemplateThree({ data }) {
  return (
    <div
      className="
    absolute bottom-12 left-10
    bg-white text-blue-900
    px-6 py-3
    border-l-8 border-yellow-400
    shadow-xl
    rounded
    "
    >
      <h1 className="font-bold text-lg">{data.name}</h1>

      <p className="text-sm">{data.role}</p>
    </div>
  );
}
