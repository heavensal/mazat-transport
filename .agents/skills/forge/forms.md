# Forge form delivery

## Verified request shape

Send `POST https://forge.1344.fr/api/v1/send_form` with JSON:

```js
{
  from_email: 'client@example.com',
  fields: {
    nom: 'Jean Client',
    message: 'Message principal',
    phone: '0612345678',
  },
  attachments: [
    {
      filename: 'photo-1.jpg',
      content_type: 'image/jpeg',
      data: '<base64>',
    },
  ],
}
```

Send `Content-Type: application/json` and `Authorization: Bearer <FORGE_TOKEN>`.

## Implementation rules

- Validate `from_email`, the feature's required fields, and attachments before sending.
- Display a short, specific error directly below each invalid field. Move focus to the first invalid field after submission; do not use a generic error when the field can be identified.
- Use native form states, not SweetAlert or a modal. When the form is valid, replace its normal content with a sending state. Prevent duplicate submissions while the request is pending.
- On success, replace the sending state with a clear confirmation that the message was sent and a response will follow.
- On a request failure, show a short error state, then return the user to the completed form so it can be corrected or submitted again. Preserve entered values and valid attachments whenever possible.
- `fields` belongs to the form feature. Do not impose a generic field list.
- An attachment is a filename, MIME type, and Base64 data. Its count, accepted types, source compression, and size limits belong to the form feature or the verified Forge contract; do not infer them from this example.
- Treat a non-successful response as an error. Do not present a success state until the request succeeds. The exact response body has not been specified and must not be invented.
- `FORGE_TOKEN` is private by default. Use a same-origin server endpoint or another server-side adapter unless Forge explicitly documents the token as public and safe for browser exposure.
- Do not claim that Forge has received an enquiry until the request succeeds.
