import { useState } from 'react';

function useEmailEditor(updateTemplate) {
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const [editedName, setEditedName] = useState('');
  const [editedDescription, setEditedDescription] = useState('');
  const [editedSubject, setEditedSubject] = useState('');
  const [editedCategory, setEditedCategory] = useState('');

  function selectTemplate(template) {
    if (!template) return;

    setSelectedTemplate({
      ...template,
      design: {
        emailBackground: template.design?.emailBackground || '#ffffff',
        blocks: template.design?.blocks || [],
      },
    });

    setEditedName(template.name);
    setEditedDescription(template.description);
    setEditedSubject(template.subject);
    setEditedCategory(template.category);
  }

  // Actualiza diseño y datos de la plantilla seleccionada.
  // `design` se mezcla con el existente en lugar de reemplazarlo.
  function updateSelectedTemplate(changes) {
    if (!selectedTemplate) return;

    setSelectedTemplate({
      ...selectedTemplate,
      ...changes,
      design: changes.design
        ? { ...selectedTemplate.design, ...changes.design }
        : selectedTemplate.design,
      updatedAt: new Date().toISOString(),
    });

    updateTemplate(selectedTemplate.id, changes);
  }

  function saveChanges() {
    if (!selectedTemplate) return false;

    const changes = {
      name: editedName.trim(),
      description: editedDescription.trim(),
      subject: editedSubject.trim(),
      category: editedCategory,
    };

    if (!changes.name || !changes.subject) {
      alert('El nombre y el asunto son obligatorios.');
      return false;
    }

    updateTemplate(selectedTemplate.id, changes);

    setSelectedTemplate((previous) => ({
      ...previous,
      ...changes,
    }));

    alert('¡Plantilla actualizada con éxito!');

    return true;
  }

  function closeEditor() {
    setSelectedTemplate(null);

    setEditedName('');
    setEditedDescription('');
    setEditedSubject('');
    setEditedCategory('');
  }

  return {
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
  };
}

export default useEmailEditor;