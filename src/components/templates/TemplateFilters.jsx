
function TemplateFilters({
  search,
  setSearch,
  category,
  setCategory,
  status,
  setStatus,
}) {
  return (
    <div className="template-filters">

      <div className="search-box">
        <span>🔍</span>

        <input
          type="text"
          placeholder="Buscar plantillas..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">Todas las categorías</option>
        <option value="Welcome">Welcome</option>
        <option value="Promotion">Promotion</option>
        <option value="Newsletter">Newsletter</option>
        <option value="Recovery">Recovery</option>
      </select>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="All">Todos los estados</option>
        <option value="Active">Active</option>
        <option value="Draft">Draft</option>
        <option value="Archived">Archived</option>
      </select>

    </div>
  );
}

export default TemplateFilters;
