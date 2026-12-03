import { useState } from 'react';
import './App.css';
import './styles/editor-polish.css';
import './styles/html-preview.css';

import useTemplates from './hooks/useTemplates';
import useEmailEditor from './hooks/useEmailEditor';

import Editor from './components/editor/Editor';
import HtmlCodeEditor from './components/editor/HtmlCodeEditor';
import TemplateEditorForm from './components/editor/TemplateEditorForm';
import EmailPreview from './components/preview/EmailPreview';
import DashboardStats from './components/dashboard/DashboardStats';
import TemplateFilters from './components/templates/TemplateFilters';
import TemplateGallery from './components/templates/TemplateGallery';
import CreateTemplateModal from './components/templates/CreateTemplateModal';
import ImportHtmlModal from './components/templates/ImportHtmlModal';

import { buildEmailHtml, downloadHtml } from './utils/exportHtml';

function App() {
  // GESTIÓN DE PLANTILLAS
  const {
    templates,
    addTemplate,
    updateTemplate,
    duplicateTemplate,
    deleteTemplate,
  } = useTemplates();

  // GESTIÓN DEL EDITOR
  const {
    selectedTemplate,
    editedName,
    setEditedName,
    editedDescription,
    setEditedDescription,
    editedSubject,
    setEditedSubject,
    editedCategory,
    setEditedCategory,
    selectTemplate,
    saveChanges,
    closeEditor,
    updateSelectedTemplate,
  } = useEmailEditor(updateTemplate);

  // FILTROS
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');

  // VISTA PREVIA
  const [previewMode, setPreviewMode] = useState('desktop');
  const [isTestMode, setIsTestMode] = useState(false);

  // MODALES
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);

  // BORRADOR (cuando no hay plantilla seleccionada)
  const [draftBlocks, setDraftBlocks] = useState([]);
  const [draftBackground, setDraftBackground] = useState('#ffffff');

  // Una plantilla importada guarda su email completo en `html`
  const isHtmlTemplate = typeof selectedTemplate?.html === 'string';

  // Todo el diseño de una plantilla vive en template.design
  const emailBlocks = selectedTemplate?.design?.blocks ?? draftBlocks;
  const emailBackground =
    selectedTemplate?.design?.emailBackground ?? draftBackground;

  // DISEÑO VISUAL
  function handleEditorBlocksChange(blocks) {
    if (selectedTemplate) {
      updateSelectedTemplate({ design: { blocks } });
    } else {
      setDraftBlocks(blocks);
    }
  }

  function handleEditorBackgroundChange(background) {
    if (selectedTemplate) {
      updateSelectedTemplate({ design: { emailBackground: background } });
    } else {
      setDraftBackground(background);
    }
  }

  // CÓDIGO HTML (plantillas importadas)
  function handleHtmlChange(html) {
    updateSelectedTemplate({ html });
  }

  // FORMULARIO DE LA PLANTILLA
  const formSetters = {
    name: setEditedName,
    description: setEditedDescription,
    subject: setEditedSubject,
    category: setEditedCategory,
  };

  function handleFieldChange(field, value) {
    formSetters[field]?.(value);
  }

  // CREAR / IMPORTAR / DUPLICAR / ELIMINAR
  function handleCreateTemplate(templateData) {
    const newTemplate = addTemplate(templateData);
    selectTemplate(newTemplate);
  }

  function handleImportTemplate(templateData) {
    const newTemplate = addTemplate(templateData);
    selectTemplate(newTemplate);
  }

  function handleDuplicateTemplate(id) {
    const newTemplate = duplicateTemplate(id);

    if (newTemplate) {
      selectTemplate(newTemplate);
    }
  }

  function handleDeleteTemplate(id) {
    const confirmed = window.confirm(
      '¿Estás seguro de que deseas eliminar esta plantilla?'
    );

    if (!confirmed) return;

    deleteTemplate(id);

    if (selectedTemplate?.id === id) {
      closeEditor();
    }
  }

  // FILTRAR PLANTILLAS
  const normalizedSearch = search.toLowerCase();

  const filteredTemplates = templates.filter((template) => {
    const matchesSearch =
      template.name.toLowerCase().includes(normalizedSearch) ||
      (template.description || '').toLowerCase().includes(normalizedSearch);

    const matchesCategory =
      category === 'All' || template.category === category;

    const matchesStatus = status === 'All' || template.status === status;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  // EXPORTACIÓN HTML
  // Los emails importados se exportan tal cual, con sus etiquetas originales.
  function getEmailHtml() {
    if (isHtmlTemplate) return selectedTemplate.html;

    return buildEmailHtml({
      subject: editedSubject,
      blocks: emailBlocks,
      emailBackground,
    });
  }

  function handleExportHTML() {
    downloadHtml(editedName, getEmailHtml());
  }

  function handleCopyHTML() {
    return navigator.clipboard.writeText(getEmailHtml());
  }

  return (
    <div className="app">
      {/* HEADER */}
      <header className="header">
        <div>
          <h1>MailStudio</h1>
          <span>Email Template Builder</span>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="import-html-btn"
            onClick={() => setIsImportModalOpen(true)}
          >
            Importar HTML
          </button>

          <button
            type="button"
            className="create-template-btn"
            onClick={() => setIsCreateModalOpen(true)}
          >
            + Nueva plantilla
          </button>
        </div>
      </header>

      <main className="workspace">
        {/* DASHBOARD */}
        <section className="dashboard-section">
          <div className="section-heading">
            <div>
              <h2>Dashboard</h2>
              <p>Administra tus campañas y plantillas de email.</p>
            </div>
          </div>

          <DashboardStats templates={templates} />
        </section>

        {/* GESTIÓN DE PLANTILLAS */}
        <section className="templates-section">
          <div className="section-heading">
            <div>
              <h2>Mis plantillas</h2>
              <p>
                Mostrando {filteredTemplates.length} de {templates.length}{' '}
                plantillas.
              </p>
            </div>
          </div>

          <TemplateFilters
            search={search}
            setSearch={setSearch}
            category={category}
            setCategory={setCategory}
            status={status}
            setStatus={setStatus}
          />

          <TemplateGallery
            templates={filteredTemplates}
            selectedTemplate={selectedTemplate}
            onSelect={selectTemplate}
            onDuplicate={handleDuplicateTemplate}
            onDelete={handleDeleteTemplate}
          />
        </section>

        {/* CONSTRUCTOR VISUAL O CÓDIGO HTML */}
        <section className="visual-editor-section">
          {isHtmlTemplate ? (
            <>
              <h2>Código HTML</h2>
              <p>
                <strong>{selectedTemplate.name}</strong> es un email importado.
                Los cambios se reflejan en la vista previa y se guardan
                automáticamente.
              </p>

              <HtmlCodeEditor
                key={selectedTemplate.id}
                value={selectedTemplate.html}
                onChange={handleHtmlChange}
              />
            </>
          ) : (
            <>
              <h2>Constructor visual de emails</h2>
              <p>Diseña tus emails utilizando bloques de contenido.</p>

              {selectedTemplate ? (
                <p className="editing-label">
                  Editando: <strong>{selectedTemplate.name}</strong>. Los
                  cambios del diseño se guardan automáticamente.
                </p>
              ) : (
                <p className="draft-notice">
                  Estás en modo borrador. Selecciona o crea una plantilla para
                  guardar tu diseño.
                </p>
              )}

              <Editor
                key={selectedTemplate?.id || 'draft'}
                blocks={emailBlocks}
                onBlocksChange={handleEditorBlocksChange}
                emailBackground={emailBackground}
                onBackgroundChange={handleEditorBackgroundChange}
              />
            </>
          )}
        </section>

        {/* EDITOR Y VISTA PREVIA */}
        <section className="selected-template">
          <h2>Editor y Vista Previa</h2>

          {selectedTemplate ? (
            <div
              className={`editor-layout ${isHtmlTemplate ? 'is-html' : ''}`}
            >
              <TemplateEditorForm
                values={{
                  name: editedName,
                  description: editedDescription,
                  subject: editedSubject,
                  category: editedCategory,
                }}
                onChange={handleFieldChange}
                onSave={saveChanges}
                onClose={closeEditor}
              />

              <EmailPreview
                subject={editedSubject}
                blocks={emailBlocks}
                html={isHtmlTemplate ? selectedTemplate.html : undefined}
                emailBackground={emailBackground}
                previewMode={previewMode}
                onPreviewModeChange={setPreviewMode}
                isTestMode={isTestMode}
                onToggleTestMode={() => setIsTestMode((previous) => !previous)}
                onExport={handleExportHTML}
                onCopy={handleCopyHTML}
              />
            </div>
          ) : (
            <p>Selecciona una plantilla para comenzar a editar.</p>
          )}
        </section>
      </main>

      {/* MODALES */}
      {isCreateModalOpen && (
        <CreateTemplateModal
          onClose={() => setIsCreateModalOpen(false)}
          onCreate={handleCreateTemplate}
        />
      )}

      {isImportModalOpen && (
        <ImportHtmlModal
          onClose={() => setIsImportModalOpen(false)}
          onImport={handleImportTemplate}
        />
      )}
    </div>
  );
}

export default App;