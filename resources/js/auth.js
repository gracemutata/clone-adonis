document.addEventListener('DOMContentLoaded', function() {

/** =========================
 * ELEMENTS
 * ========================= */

// BOUTONS D'OUVERTURE
const btnGoogle = document.getElementById('btn-google')
const btnApple = document.getElementById('btn-apple')
const btnCreerCompte = document.getElementById('btn-creer-compte')
const btnSeConnecterMobile = document.getElementById('btn-se-connecter')

// MODALS
const modalInscription = document.getElementById('modal-inscription')
const modalConnexion = document.getElementById('modal-connexion')

// BOUTONS DE FERMETURE
const btnFermerInscription = document.getElementById('modal-close-inscription')
const btnFermerConnexion = document.getElementById('modal-close-connexion')

// FORMULAIRES
const inputNom = document.getElementById('input-nom')
const inputEmail = document.getElementById('input-email')
const inputUsername = document.getElementById('input-username')
const inputPassword = document.getElementById('input-password')

const nomCounter = document.getElementById('nom-counter')
const usernameCounter = document.getElementById('username-counter')

const selectMois = document.getElementById('select-mois')
const selectJour = document.getElementById('select-jour')
const selectAnnee = document.getElementById('select-annee')

const btnSuivant = document.getElementById('btn-suivant')

// RÉCAPITULATIF ET SOUMISSION
const recapNom = document.getElementById('recap-nom')
const recapEmail = document.getElementById('recap-email')
const recapUsername = document.getElementById('recap-username')
const recapDate = document.getElementById('recap-date')

const btnInscrire = document.getElementById('btn-inscrire')
const btnContinuer = document.getElementById('btn-continuer')
const stepSuccess = document.getElementById('step-success')

const step1 = document.getElementById('step-1')
const step2 = document.getElementById('step-2')

const btnRetourStep1 = document.getElementById('btn-retour-step1')

/** =========================
 * GESTION DES MODALS
 * ========================= */

// Fonction pour ouvrir le modal d'inscription
function ouvrirModalInscription() {
  if (modalInscription) {
    modalInscription.classList.add('active')
    modalInscription.style.display = 'flex'
  }
}

// Fonction pour ouvrir le modal de connexion
function ouvrirModalConnexion() {
  if (modalConnexion) {
    modalConnexion.classList.add('active')
    modalConnexion.style.display = 'flex'
  }
}

// Fonction pour fermer le modal
function fermerModal(modal) {
  if (modal) {
    modal.classList.remove('active')
    modal.style.display = 'none'
    
    // Réinitialiser le modal à l'étape 1
    if (step1 && step2 && stepSuccess) {
      step1.classList.remove('hidden')
      step2.classList.add('hidden')
      stepSuccess.classList.add('hidden')
    }
    
    // Effacer les données du formulaire
    if (inputNom) inputNom.value = ''
    if (inputEmail) inputEmail.value = ''
    if (inputUsername) inputUsername.value = ''
    if (inputPassword) inputPassword.value = ''
    if (selectMois) selectMois.value = ''
    if (selectJour) selectJour.value = ''
    if (selectAnnee) selectAnnee.value = ''
    if (nomCounter) nomCounter.textContent = '0/50'
    if (usernameCounter) usernameCounter.textContent = '0/20'
    
    // Réinitialiser le bouton Suivant
    if (btnSuivant) btnSuivant.disabled = true
  }
}

// Ouverture modal inscription via Google
if (btnGoogle) {
  btnGoogle.addEventListener('click', ouvrirModalInscription)
}

// Ouverture modal inscription via Apple
if (btnApple) {
  btnApple.addEventListener('click', ouvrirModalInscription)
}

// Ouverture modal inscription via bouton Créer un compte
if (btnCreerCompte) {
  btnCreerCompte.addEventListener('click', ouvrirModalInscription)
}

// Ouverture modal connexion
if (btnSeConnecter) {
  btnSeConnecter.addEventListener('click', ouvrirModalConnexion)
}

// Fermeture des modals - boutons X
if (btnFermerInscription) {
  btnFermerInscription.addEventListener('click', () => {
    fermerModal(modalInscription)
  })
}

if (btnFermerConnexion) {
  btnFermerConnexion.addEventListener('click', () => {
    fermerModal(modalConnexion)
  })
}

// Fermeture des modals - clic en dehors
if (modalInscription) {
  modalInscription.addEventListener('click', (e) => {
    if (e.target === modalInscription) {
      fermerModal(modalInscription)
    }
  })
}

if (modalConnexion) {
  modalConnexion.addEventListener('click', (e) => {
    if (e.target === modalConnexion) {
      fermerModal(modalConnexion)
    }
  })
}

/** =========================
 * GENERER JOURS
 * ========================= */

if (selectJour) {
  for (let i = 1; i <= 31; i++) {
    const opt = document.createElement('option')
    opt.value = i
    opt.textContent = i
    selectJour.appendChild(opt)
  }
}

/** =========================
 * GENERER ANNEES
 * ========================= */

if (selectAnnee) {
  const currentYear = new Date().getFullYear()
  
  for (let i = currentYear; i >= 1900; i--) {
    const opt = document.createElement('option')
    opt.value = i
    opt.textContent = i
    selectAnnee.appendChild(opt)
  }
}

/** =========================
 * VALIDATION FORM
 * ========================= */

function validateForm() {
  const nomOk = inputNom && inputNom.value.trim().length > 0

  const emailOk = inputEmail &&
    inputEmail.value.includes('@') &&
    inputEmail.value.includes('.')

  const usernameOk = inputUsername &&
    inputUsername.value.trim().length >= 3

  const passwordOk = inputPassword &&
    inputPassword.value.length >= 6

  const moisOk = selectMois && selectMois.value !== ''
  const jourOk = selectJour && selectJour.value !== ''
  const anneeOk = selectAnnee && selectAnnee.value !== ''

  const valid =
    nomOk &&
    emailOk &&
    usernameOk &&
    passwordOk &&
    moisOk &&
    jourOk &&
    anneeOk

  if (btnSuivant) {
    btnSuivant.disabled = !valid
  }
}

/** =========================
 * EVENTS
 * ========================= */

if (inputNom) {
  inputNom.addEventListener('input', () => {
    nomCounter.textContent = `${inputNom.value.length}/50`
    validateForm()
  })
}

if (inputUsername) {
  inputUsername.addEventListener('input', () => {
    inputUsername.value = inputUsername.value
      .toLowerCase()
      .replace(/[^a-z0-9_]/g, '')
    usernameCounter.textContent = `${inputUsername.value.length}/20`
    validateForm()
  })
}

if (inputEmail) {
  inputEmail.addEventListener('input', validateForm)
}

if (inputPassword) {
  inputPassword.addEventListener('input', validateForm)
}

if (selectMois) {
  selectMois.addEventListener('change', validateForm)
}

if (selectJour) {
  selectJour.addEventListener('change', validateForm)
}

if (selectAnnee) {
  selectAnnee.addEventListener('change', validateForm)
}

/** =========================
 * ETAPE 1 -> ETAPE 2
 * ========================= */

if (btnSuivant) {
  btnSuivant.addEventListener('click', () => {
    if (btnSuivant.disabled) return;

    // Noms des mois pour le récapitulatif
    const moisNames = [
        '', 'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
        'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
    ];

    // Remplir les champs récapitulatifs
    if (recapNom) recapNom.value = inputNom.value;
    if (recapEmail) recapEmail.value = inputEmail.value;
    if (recapUsername) recapUsername.value = '@' + inputUsername.value;
    if (recapDate) recapDate.value = `${selectJour.value} ${moisNames[parseInt(selectMois.value)]} ${selectAnnee.value}`;

    // Basculer l'affichage
    if (step1) step1.classList.add('hidden');
    if (step2) step2.classList.remove('hidden');
  })
}

/**
 * Étape 2 → Étape 1 (bouton retour)
 */
if (btnRetourStep1) {
  btnRetourStep1.addEventListener('click', () => {
    if (step2) step2.classList.add('hidden');
    if (step1) step1.classList.remove('hidden');
  })
}

/** =========================
 * SOUMISSION FORMULAIRE
 * ========================= */

/**
 * Récupère le token CSRF depuis le cookie XSRF-TOKEN
 */
function getCsrfToken() {
    const name = 'XSRF-TOKEN'
    const value = `; ${document.cookie}`
    const parts = value.split(`; ${name}=`)
    if (parts.length === 2) {
        return decodeURIComponent(parts.pop().split(';').shift())
    }
    return null
}

/**
 * Gère la soumission du formulaire d'inscription
 */
if (btnInscrire) {
    btnInscrire.addEventListener('click', async (e) => {
        e.preventDefault()

        // Récupérer le token CSRF
        const csrfToken = getCsrfToken()

        if (!csrfToken) {
            alert('Erreur de sécurité: token CSRF manquant')
            return
        }

        // Préparer les données
        const formData = new FormData()
        formData.append('name', inputNom.value)
        formData.append('email', inputEmail.value)
        formData.append('username', inputUsername.value)
        formData.append('password', inputPassword.value)
        formData.append('_csrf', csrfToken)

        try {
            // Envoyer la requête
            const response = await fetch('/register', {
                method: 'POST',
                body: formData,
            })

            if (response.ok) {
                // Afficher l'écran de succès
                step2.classList.add('hidden')
                stepSuccess.classList.remove('hidden')
            } else {
                // Gérer les erreurs
                const error = await response.text()
                alert('Erreur lors de l\'inscription: ' + error)
            }
        } catch (err) {
            console.error('Erreur:', err)
            alert('Erreur lors de la connexion au serveur')
        }
    })
}

/**
 * Bouton continuer après succès (redirige vers /feed)
 */
if (btnContinuer) {
    btnContinuer.addEventListener('click', () => {
        window.location.href = '/feed'
    })
}
})

/**
 * MODAL CONNEXION
 */
const modalConnexion = document.getElementById('modal-connexion')

/**
 * Bouton ouvrir modal
 */
const btnSeConnecter = document.getElementById('btn-se-connecter')

/**
 * Bouton fermer modal
 */
const btnCloseConnexion = document.getElementById('modal-close-connexion')

/**
 * Ouvrir modal
 */
function openModal(modal) {
    if (!modal) return

    modal.classList.add('active')
    document.body.style.overflow = 'hidden'
}

/**
 * Fermer modal
 */
function closeModal(modal) {
    if (!modal) return

    modal.classList.remove('active')
    document.body.style.overflow = 'auto'
}

/**
 * CLICK → ouvrir login
 */
btnSeConnecter?.addEventListener('click', () => {
    openModal(modalConnexion)
})

/**
 * Fermer avec le X
 */
btnCloseConnexion?.addEventListener('click', () => {
    closeModal(modalConnexion)
})

/**
 * Fermer quand on clique en dehors
 */
modalConnexion?.addEventListener('click', (e) => {
    if (e.target === modalConnexion) {
        closeModal(modalConnexion)
    }
})