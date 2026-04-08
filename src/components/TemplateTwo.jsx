export default function TemplateTwo({ data }) {
  return (
    <div
      className="
absolute bottom-12 left-10
bg-gradient-to-r
from-blue-900
to-blue-600
text-white
px-8 py-4
border-b-4 border-yellow-400
shadow-2xl
"
    >
      <h1 className="font-bold text-xl">{data.name}</h1>

      <p className="opacity-80">{data.role}</p>
    </div>
  );
}
