document.addEventListener('DOMContentLoaded', () => {
  const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
  tooltipTriggerList.forEach(function (tooltipTriggerEl) {
    new bootstrap.Tooltip(tooltipTriggerEl);
  });
});


// draft reults table 
import { loadDraftData } from './dataLoader.js';
import { renderDraftTable } from './tables.js';

$(document).ready(async function () {
  const draftData = await loadDraftData();
  renderDraftTable(draftData);
});