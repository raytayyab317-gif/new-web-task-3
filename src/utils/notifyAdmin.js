export const ADMIN_EMAIL = 'raytayyab317@gmail.com';
const FORMSUBMIT_AJAX_URL = `https://formsubmit.co/ajax/${ADMIN_EMAIL}`;

export async function sendAdminNotification({ subject, replyTo, fields }) {
  const response = await fetch(FORMSUBMIT_AJAX_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      _subject: subject,
      _template: 'table',
      _captcha: 'false',
      ...(replyTo ? { _replyto: replyTo } : {}),
      adminEmail: ADMIN_EMAIL,
      submittedAt: new Date().toISOString(),
      ...fields,
    }),
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  const message = typeof data?.message === 'string' ? data.message : '';
  const isSuccess = data?.success === true || data?.success === 'true';
  const needsActivation = message.toLowerCase().includes('activat');

  if (needsActivation) {
    return {
      ok: true,
      needsActivation: true,
      message: `One-time activation email sent to ${ADMIN_EMAIL}. Click "Activate Form" in that inbox message to receive this and all future notifications.`,
    };
  }

  if (response.ok && isSuccess) {
    return {
      ok: true,
      needsActivation: false,
      message: `Confirmation sent to ${ADMIN_EMAIL}.`,
    };
  }

  throw new Error(message || 'Unable to send notification right now. Please try again.');
}
