import { useState } from "react";

export default function ControlPanel() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [template, setTemplate] = useState("1");
  const [photo, setPhoto] = useState(null);

  const submit = async (e) => {
    e.preventDefault();

    const form = new FormData();

    form.append("name", name);
    form.append("role", role);
    form.append("template", template);

    if (photo) form.append("photo", photo);

    await fetch("http://localhost:3000/lowerthird", {
      method: "POST",
      body: form,
    });

    alert("updated");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <form
        onSubmit={submit}
        className="bg-white p-8 rounded shadow w-96 space-y-4"
      >
        <h1 className="text-xl font-bold">Lower Third Control</h1>

        <input
          placeholder="Nama"
          className="w-full border p-2 rounded"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Role"
          className="w-full border p-2 rounded"
          onChange={(e) => setRole(e.target.value)}
        />

        <select
          className="w-full border p-2 rounded"
          onChange={(e) => setTemplate(e.target.value)}
        >
          <option value="1">Template 1</option>
          <option value="2">Template 2</option>
          <option value="3">Template 3</option>
        </select>

        <input type="file" onChange={(e) => setPhoto(e.target.files[0])} />

        <button className="w-full bg-blue-900 text-white py-2 rounded">
          Update
        </button>
      </form>
    </div>
  );
}
