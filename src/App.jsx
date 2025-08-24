import { useState } from "react";

export default function App() {
  const [reports, setReports] = useState([]);
  const [form, setForm] = useState({ type: "", description: "", location: "", image: "" });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image" && files && files[0]) {
      const fileReader = new FileReader();
      fileReader.onload = () => setForm({ ...form, image: fileReader.result });
      fileReader.readAsDataURL(files[0]);
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setReports([...reports, { ...form, id: Date.now() }]);
    setForm({ type: "", description: "", location: "", image: "" });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="max-w-5xl mx-auto mb-6">
        <h1 className="text-3xl font-bold text-center mb-1 text-blue-700">ComuniFácil</h1>
        <p className="text-center text-gray-600">Reporte problemas urbanos com foto, descrição e localização.</p>
      </header>

      <main className="grid max-w-5xl mx-auto grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-xl font-semibold mb-4">Reportar Problema</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <select name="type" value={form.type} onChange={handleChange} className="w-full p-2 border rounded" required>
              <option value="">Selecione o tipo de problema</option>
              <option value="Buraco na rua">Buraco na rua</option>
              <option value="Iluminação pública">Iluminação pública</option>
              <option value="Lixo acumulado">Lixo acumulado</option>
              <option value="Outros">Outros</option>
            </select>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Descrição do problema"
              className="w-full p-2 border rounded min-h-[96px]"
              required
            />

            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="Localização (rua, bairro, cidade)"
              className="w-full p-2 border rounded"
              required
            />

            <input type="file" name="image" accept="image/*" onChange={handleChange} className="w-full" />

            <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
              Enviar Denúncia
            </button>
          </form>
        </section>

        <section className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-xl font-semibold mb-4">Problemas Reportados</h2>
          {reports.length === 0 ? (
            <p className="text-gray-500">Nenhum problema reportado ainda.</p>
          ) : (
            <ul className="space-y-4">
              {reports.map((r) => (
                <li key={r.id} className="border p-3 rounded-lg">
                  <p className="font-bold">{r.type}</p>
                  <p className="text-gray-700">{r.description}</p>
                  <p className="text-sm text-gray-500">📍 {r.location}</p>
                  {r.image && <img src={r.image} alt="Evidência" className="mt-2 max-h-40 rounded" />}
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}

