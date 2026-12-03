
function DashboardStats({ templates }) {
  const totalTemplates = templates.length;

  const activeTemplates = templates.filter(
    (template) => template.status === 'Active'
  ).length;

  const draftTemplates = templates.filter(
    (template) => template.status === 'Draft'
  ).length;

  const archivedTemplates = templates.filter(
    (template) => template.status === 'Archived'
  ).length;

  const stats = [
    {
      title: 'Total de plantillas',
      value: totalTemplates,
      icon: '📁',
      color: 'blue',
    },
    {
      title: 'Activas',
      value: activeTemplates,
      icon: '📨',
      color: 'green',
    },
    {
      title: 'Borradores',
      value: draftTemplates,
      icon: '📝',
      color: 'orange',
    },
    {
      title: 'Archivadas',
      value: archivedTemplates,
      icon: '📦',
      color: 'gray',
    },
  ];

  return (
    <div className="dashboard-stats">
      {stats.map((stat) => (
        <div
          className={`stat-card ${stat.color}`}
          key={stat.title}
        >
          <div className="stat-info">
            <p>{stat.title}</p>
            <h3>{stat.value}</h3>
          </div>

          <span className="stat-icon">{stat.icon}</span>
        </div>
      ))}
    </div>
  );
}

export default DashboardStats;
