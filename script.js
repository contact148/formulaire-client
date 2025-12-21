// URL du script Google Apps Script
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby6xceiFK6e5xw2lUVSMVoB_Ke68bCeXsphntEoH4NCgUvI3Erk256QvMrfERLn8pvp4g/exec';

// Récupérer l'ID du client depuis l'URL
function getClientIdFromURL() {
      const params = new URLSearchParams(window.location.search);
      return params.get('id');
}

// Initialiser le formulaire au chargement
document.addEventListener('DOMContentLoaded', function() {
      const clientId = getClientIdFromURL();

                              if (!clientId) {
                                        showMessage('Erreur: ID client manquant. Utilisez votre lien personnel.', 'error');
                                        document.querySelector('.btn-submit').disabled = true;
                                        return;
                              }

                              // Pré-remplir le nom du client et l'ID caché
                              document.getElementById('client-name').value = clientId;

                              // Ajouter un écouteur au formulaire pour la soumission
                              document.getElementById('demande-form').addEventListener('submit', handleFormSubmit);
});

// Gérer la soumission du formulaire
async function handleFormSubmit(event) {
      event.preventDefault();

    const clientId = getClientIdFromURL();
      const clientName = document.getElementById('client-name').value;
      const dimensionsPierres = document.getElementById('dimensions').value;
      const detailsSupp = document.getElementById('details').value;
      const demanderPlan = document.getElementById('plan-checkbox').checked;

    // Valider les champs obligatoires
    if (!dimensionsPierres.trim()) {
              showMessage('Veuillez remplir les dimensions des pierres.', 'error');
              return;
    }

    // Afficher le message de chargement
    showMessage('Envoi de votre demande...', 'loading');
      document.querySelector('.btn-submit').disabled = true;

    try {
              // Préparer les données
          const formData = new FormData();
              formData.append('clientId', clientId);
              formData.append('clientName', clientName);
              formData.append('dimensionsPierres', dimensionsPierres);
              formData.append('detailsSupp', detailsSupp);
              formData.append('demanderPlan', demanderPlan);

          // Envoyer les données au script Google Apps Script
          const response = await fetch(SCRIPT_URL, {
                        method: 'POST',
                        body: formData
          });

          const result = await response.json();

          if (result.success) {
                        showMessage('✓ Votre demande a été envoyée avec succès! Nous vous contacterons bientôt.', 'success');
                        // Réinitialiser le formulaire
                  document.getElementById('demande-form').reset();
                        document.getElementById('client-name').value = clientId;
          } else {
                        showMessage('Erreur: ' + result.message, 'error');
                        document.querySelector('.btn-submit').disabled = false;
          }
    } catch (error) {
              console.error('Erreur:', error);
              showMessage('Erreur lors de l\'envoi. Vérifiez votre connexion et réessayez.', 'error');
              document.querySelector('.btn-submit').disabled = false;
    }
}

// Afficher un message de statut
function showMessage(message, type) {
      const statusDiv = document.getElementById('status-message');
      statusDiv.textContent = message;
      statusDiv.className = 'status-message ' + type;
      statusDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Amélioration du drag & drop pour les fichiers
const fileInputWrapper = document.querySelector('.file-input-wrapper');
const fileInput = document.getElementById('fichiers');

if (fileInputWrapper && fileInput) {
      fileInputWrapper.addEventListener('click', () => fileInput.click());

    // Drag & drop
    fileInputWrapper.addEventListener('dragover', (e) => {
              e.preventDefault();
              fileInputWrapper.style.borderColor = '#3498db';
              fileInputWrapper.style.backgroundColor = 'rgba(52, 152, 219, 0.1)';
    });

    fileInputWrapper.addEventListener('dragleave', () => {
              fileInputWrapper.style.borderColor = '#ecf0f1';
              fileInputWrapper.style.backgroundColor = '#f8f9fa';
    });

    fileInputWrapper.addEventListener('drop', (e) => {
              e.preventDefault();
              fileInputWrapper.style.borderColor = '#ecf0f1';
              fileInputWrapper.style.backgroundColor = '#f8f9fa';

                                              if (e.dataTransfer.files.length) {
                                                            fileInput.files = e.dataTransfer.files;
                                                            updateFileInputText();
                                              }
    });

    fileInput.addEventListener('change', updateFileInputText);
}

function updateFileInputText() {
      const fileInput = document.getElementById('fichiers');
      const fileText = document.querySelector('.file-input-text');

    if (fileInput.files.length > 0) {
              if (fileInput.files.length === 1) {
                            fileText.textContent = `1 fichier sélectionné: ${fileInput.files[0].name}`;
              } else {
                            fileText.textContent = `${fileInput.files.length} fichiers sélectionnés`;
              }
    } else {
              fileText.textContent = 'Cliquez ou déposez des fichiers ici';
    }
}
