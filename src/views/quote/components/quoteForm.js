import { sendFormWithForge } from '../../../integrations/forge/forms.js';
import { resizeContactPhotos } from '../../../lib/quote-photos.js';
import { parisDate, callbackSlots } from '../../../lib/quote-schedule.js';
import { setupValidation } from '../../../lib/quote-validation.js';
import { setupPhotoPicker } from '../../../lib/quote-photo-picker.js';
const form = document.querySelector('#quote-form');
if (form) {
  const project = form.querySelector('#project-type');
  const fieldsets = [...form.querySelectorAll('[data-step]')];
  const review = form.querySelector('#quote-review');
  const previous = form.querySelector('#previous');
  const next = form.querySelector('#next');
  const progress = form.querySelector('#step-progress');
  const label = form.querySelector('#step-label');
  const sendButton = form.querySelector('#send-request');
  const confirmation = form.querySelector('#quote-confirmation');
  const photos = form.querySelector('#quote-photos');
  const photoSelection = form.querySelector('#photos-selection');
  const clearPhotos = form.querySelector('#clear-photos');
  const callback = form.querySelector('#callback-slot');
  const panel = document.querySelector('#submission-panel');
  const panelTitle = panel.querySelector('#submission-title');
  const panelMessage = panel.querySelector('#submission-message');
  const panelIcon = panel.querySelector('#submission-icon');
  const returnButton = panel.querySelector('#return-to-quote');
  let sending = false;
  let sent = false;
  const volume = form.querySelector('#volume');
  const inventory = form.querySelector('#inventory');
  const date = form.querySelector('#moving-date');
  const flexibility = form.querySelector('#flexibility');
  const senderContactStatus = form.querySelector('#sender-contact-status');
  const senderContactFields = form.querySelector('#sender-contact-fields');
  const recipientContactStatus = form.querySelector(
    '#recipient-contact-status',
  );
  const recipientContactFields = form.querySelector(
    '#recipient-contact-fields',
  );
  const incotermStatus = form.querySelector('#incoterm-status');
  const incotermDetails = form.querySelector('#incoterm-details');
  const incotermValue = form.querySelector('#incoterm-value');
  let step = 0;
  let recap = '';
  let requestReference = '';
  let formFields = {};
  const params = new URLSearchParams(location.search);
  function selectParam(id, param) {
    const select = form.querySelector(id);
    const value = params.get(param);
    if (value && [...select.options].some((o) => o.value === value))
      select.value = value;
  }
  selectParam('#project-type', 'type');
  selectParam('#offer', 'formule');
  for (const checkbox of form.querySelectorAll('[data-service]')) {
    checkbox.checked = params
      .getAll('service')
      .includes(checkbox.dataset.service);
  }
  function refreshSchedule() {
    date.min = parisDate();
    date.setCustomValidity(
      date.value && date.value < date.min
        ? 'Choisissez une date à partir d’aujourd’hui.'
        : '',
    );
    const selected = callback.value;
    const options = callbackSlots();
    callback.replaceChildren(new Option('Sans préférence', ''));
    for (const slot of options) {
      const option = new Option(slot.label, slot.value);
      option.disabled = slot.disabled;
      callback.append(option);
    }
    if (
      selected &&
      !options.some((slot) => slot.value === selected && !slot.disabled)
    ) {
      const expired = new Option(
        'Créneau passé — choisissez une autre plage',
        selected,
      );
      expired.disabled = true;
      callback.append(expired);
      callback.setCustomValidity(
        'Ce créneau est passé. Choisissez une autre plage ou « Sans préférence ».',
      );
    } else {
      callback.setCustomValidity('');
    }
    callback.value = selected;
  }
  const validation = setupValidation(form);
  const photoPicker = setupPhotoPicker(
    photos,
    form.querySelector('#photos-preview'),
    photoSelection,
    clearPhotos,
    validation.show,
  );
  date.addEventListener('input', refreshSchedule);
  callback.addEventListener('change', refreshSchedule);
  window.addEventListener('focus', refreshSchedule);
  const steps = () =>
    fieldsets.filter(
      (f) => f.dataset.step !== 'export' || project.value === 'export',
    );
  function conditionals() {
    for (const select of form.querySelectorAll('[data-elevator]')) {
      const container = form.querySelector(
        `[data-elevator-details="${select.dataset.elevator}"]`,
      );
      const input = container.querySelector('input');
      container.hidden = select.value !== 'oui';
      input.disabled = container.hidden;
      input.required = !container.hidden;
    }
    const company = form.querySelector('[data-business]');
    company.hidden = project.value !== 'entreprise';
    for (const input of company.querySelectorAll('input'))
      input.disabled = company.hidden;
    date.required =
      flexibility.value === 'date-fixe' || flexibility.value === 'flexible';
    const senderIsOther = senderContactStatus.value === 'autre';
    senderContactFields.hidden = !senderIsOther;
    for (const input of senderContactFields.querySelectorAll('input')) {
      input.disabled = !senderIsOther;
      input.required = senderIsOther;
    }
    const recipientIsOther = recipientContactStatus.value === 'autre';
    recipientContactFields.hidden = !recipientIsOther;
    for (const input of recipientContactFields.querySelectorAll('input')) {
      input.disabled = !recipientIsOther;
      input.required = recipientIsOther;
    }
    const incotermIsDefined = incotermStatus.value === 'defini';
    incotermDetails.hidden = !incotermIsDefined;
    incotermValue.disabled = !incotermIsDefined;
    incotermValue.required = incotermIsDefined;
  }
  function render(focus = true) {
    const active = steps();
    fieldsets.forEach((f) => {
      const current = active[step] === f;
      f.hidden = !current;
      f.disabled = !current;
    });
    conditionals();
    refreshSchedule();
    const isReview = step === active.length;
    review.hidden = !isReview;
    next.hidden = isReview;
    sendButton.hidden = !isReview;
    previous.hidden = step === 0;
    progress.max = active.length + 1;
    progress.value = step + 1;
    label.textContent = `Étape ${step + 1} sur ${active.length + 1} · ${isReview ? 'Confirmation' : active[step].querySelector('legend').textContent}`;
    next.textContent =
      step === active.length - 1 ? 'Préparer l’envoi' : 'Continuer';
    if (focus)
      (isReview
        ? review.querySelector('h2')
        : active[step].querySelector('legend')
      )?.focus();
  }
  function buildSummary() {
    // Read only active paths. Re-enable fields briefly for FormData, then restore the view.
    const active = steps();
    fieldsets.forEach((f) => (f.disabled = !active.includes(f)));
    conditionals();
    if (!requestReference) requestReference = `PREPA-${crypto.randomUUID()}`;
    const selectLabels = new Map(
      [...form.querySelectorAll('select')].map((s) => [
        s.name,
        s.selectedOptions[0]?.textContent || s.value,
      ]),
    );
    const entries = [...new FormData(form).entries()]
      .filter(
        (entry) => typeof entry[1] === 'string' && entry[1].trim().length > 0,
      )
      .map(([name, value]) => [
        name,
        name === 'Téléphone'
          ? `+33${value.trim().replace(/^0/, '')}`
          : selectLabels.get(name) || value.trim(),
      ]);
    formFields = {};
    for (const [name, value] of entries) {
      formFields[name] = formFields[name]
        ? `${formFields[name]}, ${value}`
        : value;
    }
    formFields['Photos jointes'] = String(photoPicker.getFiles().length);
    recap = `DEMANDE DE DEVIS MAZAT TRANSPORTS & DÉMÉNAGEMENT\nRéférence locale de préparation : ${requestReference}\nPréparée le : ${new Date().toLocaleString('fr-FR', { timeZone: 'Europe/Paris' })}\n\n${Object.entries(
      formFields,
    )
      .map(([name, value]) => `${name} : ${value}`)
      .join(
        '\n',
      )}\n\nCette demande n’est pas un devis contractuel. Aucun prix n’est calculé.`;
    confirmation.textContent = `${photoPicker.getFiles().length} photo(s) accompagneront votre demande. Nous vous recontacterons aux coordonnées indiquées.`;
  }
  form.noValidate = true;
  progress.hidden = false;
  form.querySelector('.form-buttons').hidden = false;
  form.addEventListener('change', () => {
    conditionals();
  });
  [volume, inventory].forEach((input) =>
    input.addEventListener('input', () => {
      volume.setCustomValidity('');
      if (volume.getAttribute('aria-invalid')) validation.show(volume);
    }),
  );
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (sending || sent) return;
    refreshSchedule();
    const active = steps();
    const fieldset = active[step];
    if (!fieldset) return;
    if (fieldset.dataset.step === 'volume')
      volume.setCustomValidity(
        !volume.value && !inventory.value.trim()
          ? 'Indiquez un volume estimé ou décrivez votre inventaire.'
          : '',
      );
    if (!validation.validate(fieldset)) return;
    step++;
    if (step === active.length) buildSummary();
    render();
  });
  previous.addEventListener('click', () => {
    if (step > 0) {
      step--;
      render();
    }
  });
  function showSubmission(state, detail = '') {
    form.hidden = true;
    panel.hidden = false;
    returnButton.hidden = state !== 'error';
    panelIcon.textContent =
      state === 'sending' ? '…' : state === 'success' ? '✓' : '!';
    panelIcon.className = `mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full text-3xl ${state === 'error' ? 'bg-red-100 text-red-800' : state === 'success' ? 'bg-emerald-100 text-emerald-800' : 'bg-sky-100 text-sky-800 motion-safe:animate-pulse'}`;
    panelTitle.textContent =
      state === 'sending'
        ? 'En cours d’envoi'
        : state === 'success'
          ? 'Envoi réussi'
          : 'L’envoi a échoué';
    panelMessage.textContent =
      state === 'sending'
        ? 'Préparation des photos et transmission de votre demande…'
        : state === 'success'
          ? 'Nous vous répondrons rapidement.'
          : `${detail} Vos réponses et vos photos sont conservées. Revenez à votre demande pour les vérifier ou réessayer.`;
    panelTitle.focus();
  }
  returnButton.addEventListener('click', () => {
    panel.hidden = true;
    form.hidden = false;
    render();
  });
  sendButton.addEventListener('click', async () => {
    if (sending || sent) return;
    refreshSchedule();
    const active = steps();
    // Revalidate every relevant step before sending, including dates after midnight.
    fieldsets.forEach((fieldset) => {
      fieldset.disabled = !active.includes(fieldset);
    });
    conditionals();
    volume.setCustomValidity(
      !volume.value && !inventory.value.trim()
        ? 'Indiquez un volume estimé ou décrivez votre inventaire.'
        : '',
    );
    const invalid = active.find((fieldset) =>
      [...fieldset.querySelectorAll('input, select, textarea')].some(
        (input) => !input.checkValidity(),
      ),
    );
    if (invalid) {
      step = active.indexOf(invalid);
      render();
      validation.validate(invalid);
      return;
    }
    buildSummary();
    render(false);
    sending = true;
    sendButton.disabled = true;
    showSubmission('sending');
    try {
      const email = formFields['Email']?.trim();
      if (!email) throw new Error('Votre adresse email est manquante.');
      const attachments = await resizeContactPhotos(photoPicker.getFiles());
      await sendFormWithForge(form.dataset.forgeFormToken ?? '', {
        from_email: email,
        fields: {
          ...formFields,
          nom: [formFields['Prénom'], formFields['Nom']]
            .filter(Boolean)
            .join(' '),
          email,
          phone: formFields['Téléphone'] ?? '',
          message: recap,
        },
        attachments,
      });
      sent = true;
      showSubmission('success');
      photoPicker.reset();
    } catch (error) {
      showSubmission(
        'error',
        error instanceof Error
          ? error.message
          : 'Une erreur inattendue est survenue.',
      );
    } finally {
      sending = false;
      sendButton.disabled = sent;
    }
  });
  render(false);
}
