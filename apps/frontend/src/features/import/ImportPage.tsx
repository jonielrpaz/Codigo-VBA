export const ImportPage = () => (
  <section className="bg-white p-6 rounded-xl shadow space-y-3">
    <h2 className="text-2xl font-semibold">Importação Excel</h2>
    <input type="file" accept=".xlsx,.xls" className="block" />
    <p className="text-slate-600">Upload com prévia e validação de colunas (base inicial).</p>
  </section>
);
