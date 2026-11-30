// Sends the contact form to the API route. Returns { success: true } when the
// email was accepted, or { error, isRateLimited } when it was not sent, so the
// form can tell the visitor their message did not go through.
export const sendContactFormSubmission = async ({
  fields,
  honeypotValue,
  formRenderedAt,
}) => {
  try {
    const response = await fetch('/api/mailgun/send-contact-form-submission', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fields,
        honeypotValue,
        formRenderedAt,
      }),
    });
    // A response that is not JSON (such as a host error page) still counts as
    // a failed send below, through response.ok.
    const responseBody = await response.json().catch(() => ({}));

    if (!response.ok) {
      return {
        error: responseBody.error || 'Error sending contact form submission',
        isRateLimited: response.status === 429,
      };
    }
    return responseBody;
  } catch (err) {
    console.error('Error sending contact form submission:', err);
    return { error: 'Error sending contact form submission' };
  }
};
