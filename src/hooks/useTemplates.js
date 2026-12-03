import { useEffect, useState } from 'react';
import initialTemplates from '../data/templates';
import { getTemplates, saveTemplates } from '../utils/storage';

// Todo el diseño vive en template.design.
// También migra datos antiguos guardados con blocks / emailBackground en la raíz.
function normalizeTemplate(template) {
  const {
    blocks: legacyBlocks,
    emailBackground: legacyBackground,
    ...rest
  } = template;

  return {
    ...rest,
    design: {
      emailBackground:
        template.design?.emailBackground || legacyBackground || '#ffffff',
      blocks: template.design?.blocks || legacyBlocks || [],
    },
  };
}

function useTemplates() {
  const [templates, setTemplates] = useState(() =>
    getTemplates(initialTemplates).map(normalizeTemplate)
  );

  // Guardado automático
  useEffect(() => {
    saveTemplates(templates);
  }, [templates]);

  function addTemplate(template) {
    const now = new Date().toISOString();

    const newTemplate = normalizeTemplate({
      ...template,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    });

    setTemplates((previous) => [...previous, newTemplate]);

    return newTemplate;
  }

  function updateTemplate(id, changes) {
    setTemplates((previous) =>
      previous.map((template) =>
        template.id === id
          ? normalizeTemplate({
              ...template,
              ...changes,
              design: changes.design
                ? { ...template.design, ...changes.design }
                : template.design,
              updatedAt: new Date().toISOString(),
            })
          : template
      )
    );
  }

  function duplicateTemplate(id) {
    const original = templates.find((template) => template.id === id);

    if (!original) return null;

    const now = new Date().toISOString();

    const copy = {
      ...original,
      id: crypto.randomUUID(),
      name: `${original.name} (Copia)`,
      status: 'Draft',
      design: {
        ...original.design,
        blocks: original.design.blocks.map((block) => ({
          ...block,
          id: crypto.randomUUID(),
          styles: { ...block.styles },
        })),
      },
      createdAt: now,
      updatedAt: now,
    };

    setTemplates((previous) => [...previous, copy]);

    return copy;
  }

  function deleteTemplate(id) {
    setTemplates((previous) =>
      previous.filter((template) => template.id !== id)
    );
  }

  return {
    templates,
    addTemplate,
    updateTemplate,
    duplicateTemplate,
    deleteTemplate,
  };
}

export default useTemplates;