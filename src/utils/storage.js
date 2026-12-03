const STORAGE_KEY = 'mailstudio_templates';

// Avisar una sola vez por sesión, no en cada tecla mientras el error persiste
let hasWarnedAboutQuota = false;

// Recuperar plantillas
export function getTemplates(initialTemplates) {
  try {
    const savedTemplates = localStorage.getItem(STORAGE_KEY);

    return savedTemplates ? JSON.parse(savedTemplates) : initialTemplates;
  } catch (error) {
    console.error('Error al recuperar plantillas:', error);
    return initialTemplates;
  }
}

// Guardar plantillas
export function saveTemplates(templates) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(templates));
    hasWarnedAboutQuota = false;
    return true;
  } catch (error) {
    console.error('Error al guardar plantillas:', error);

    // localStorage tiene un límite cercano a 5 MB: si se llena, los cambios
    // dejan de guardarse y la persona debe saberlo.
    const isQuotaError =
      error?.name === 'QuotaExceededError' ||
      error?.name === 'NS_ERROR_DOM_QUOTA_REACHED';

    if (isQuotaError && !hasWarnedAboutQuota) {
      hasWarnedAboutQuota = true;
      alert(
        'El almacenamiento del navegador está lleno y tus últimos cambios no se guardaron. ' +
          'Exporta las plantillas que necesites y elimina las que ya no uses.'
      );
    }

    return false;
  }
}