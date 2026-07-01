# Create Client Endpoint

## Overview

Creates a client with main registration data, contacts, addresses, and documents in a single request.

The backend saves the client and all nested records together, then returns the created client with its related data.

## Endpoint

```http
POST /api/clients
```

## Success Response

```http
200 OK
```

## Request Body

```json
{
  "name": "Nobre Camarins LTDA",
  "clientType": "COMPANY",
  "tradeName": "Nobre Camarins",
  "documentNumber": "12345678000199",
  "stateRegistration": "123456789",
  "municipalRegistration": "987654321",
  "notes": "Client registered from web form",
  "contacts": [
    {
      "type": "PRIMARY",
      "name": "Thaynara Gonçalves",
      "jobTitle": "Administrator",
      "phone": "62995627245",
      "email": "contato@nobrecamarins.com",
      "notes": "Main contact",
      "isPrimary": true
    }
  ],
  "addresses": [
    {
      "type": "BILLING",
      "street": "Avenida Exemplo",
      "number": "500",
      "complement": "Sala 2",
      "neighborhood": "Centro",
      "city": "Goiânia",
      "state": "GO",
      "zipCode": "74000000",
      "country": "Brazil",
      "notes": "Billing address",
      "isPrimary": true
    }
  ],
  "documents": [
    {
      "type": "CNPJ",
      "fileUrl": "https://example.com/documents/cnpj.pdf",
      "fileName": "cnpj.pdf",
      "mimeType": "application/pdf",
      "size": 123456,
      "notes": "CNPJ document"
    }
  ]
}
```

## Client Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | Yes | Client name or company legal name. |
| `clientType` | enum | Yes | Client type. Accepted values: `INDIVIDUAL`, `COMPANY`. |
| `tradeName` | string | No | Company trade name. Usually used for company clients. |
| `documentNumber` | string | No | CPF or CNPJ number. |
| `stateRegistration` | string | No | State registration number. |
| `municipalRegistration` | string | No | Municipal registration number. |
| `notes` | string | No | General notes about the client. |
| `contacts` | array | No | Client contact list. |
| `addresses` | array | No | Client address list. |
| `documents` | array | No | Uploaded client document list. |

## Client Type Values

```ts
"INDIVIDUAL" | "COMPANY"
```

| Value | Meaning |
| --- | --- |
| `INDIVIDUAL` | Pessoa física. |
| `COMPANY` | Pessoa jurídica. |

## Contact Fields

Contacts are sent in the `contacts` array.

```json
{
  "type": "PRIMARY",
  "name": "Thaynara Gonçalves",
  "jobTitle": "Administrator",
  "phone": "62995627245",
  "email": "thaynara@example.com",
  "notes": "Main contact",
  "isPrimary": true
}
```

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `type` | enum | No | Contact type. |
| `name` | string | No | Contact person's name. |
| `jobTitle` | string | No | Contact person's role or job title. |
| `phone` | string | No | Contact phone. |
| `email` | string | No | Contact email. Must be a valid email if provided. |
| `notes` | string | No | Contact notes. |
| `isPrimary` | boolean | No | Whether this is the primary contact. |

### Contact Type Values

```ts
"PRIMARY" | "BILLING" | "DELIVERY" | "OTHER"
```

## Address Fields

Addresses are sent in the `addresses` array.

```json
{
  "type": "PRIMARY",
  "street": "Rua Exemplo",
  "number": "123",
  "complement": "Sala 2",
  "neighborhood": "Centro",
  "city": "Goiânia",
  "state": "GO",
  "zipCode": "74000000",
  "country": "Brazil",
  "notes": "Main address",
  "isPrimary": true
}
```

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `type` | enum | No | Address type. |
| `street` | string | No | Street name. |
| `number` | string | No | Address number. |
| `complement` | string | No | Address complement. |
| `neighborhood` | string | No | Neighborhood. |
| `city` | string | No | City. |
| `state` | string | No | State or UF. |
| `zipCode` | string | No | Postal code or CEP. |
| `country` | string | No | Country. Backend default is `Brazil`. |
| `notes` | string | No | Address notes. |
| `isPrimary` | boolean | No | Whether this is the primary address. |

### Address Type Values

```ts
"PRIMARY" | "BILLING" | "DELIVERY" | "OTHER"
```

## Document Fields

Documents are sent in the `documents` array.

```json
{
  "type": "CPF",
  "fileUrl": "https://example.com/documents/cpf.pdf",
  "fileName": "cpf.pdf",
  "mimeType": "application/pdf",
  "size": 123456,
  "notes": "CPF document"
}
```

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `type` | enum | Yes | Document type. |
| `fileUrl` | string | Yes | Uploaded file URL. Must be a valid URL. |
| `fileName` | string | No | Original file name. |
| `mimeType` | string | No | File MIME type. Example: `application/pdf`, `image/png`. |
| `size` | number | No | File size in bytes. |
| `notes` | string | No | Document notes. |

### Document Type Values

```ts
"CPF"
| "CNPJ"
| "STATE_REGISTRATION"
| "MUNICIPAL_REGISTRATION"
| "ID_CARD"
| "DRIVER_LICENSE"
| "ADDRESS_PROOF"
| "COMPANY_REGISTRATION"
| "OTHER"
```

## Minimal Individual Example

```json
{
  "name": "Thaynara Gonçalves",
  "clientType": "INDIVIDUAL"
}
```

## Full Individual Example

```json
{
  "name": "Thaynara Gonçalves",
  "clientType": "INDIVIDUAL",
  "documentNumber": "04150008159",
  "contacts": [
    {
      "type": "PRIMARY",
      "phone": "62995627245",
      "email": "thaynara@example.com",
      "isPrimary": true
    }
  ],
  "addresses": [
    {
      "type": "PRIMARY",
      "street": "Rua Exemplo",
      "number": "123",
      "city": "Goiânia",
      "state": "GO",
      "zipCode": "74000000",
      "isPrimary": true
    }
  ],
  "documents": [
    {
      "type": "CPF",
      "fileUrl": "https://example.com/documents/cpf.pdf",
      "fileName": "cpf.pdf",
      "mimeType": "application/pdf"
    }
  ]
}
```

## Full Company Example

```json
{
  "name": "Nobre Camarins LTDA",
  "clientType": "COMPANY",
  "tradeName": "Nobre Camarins",
  "documentNumber": "12345678000199",
  "stateRegistration": "123456789",
  "municipalRegistration": "987654321",
  "contacts": [
    {
      "type": "PRIMARY",
      "name": "Thaynara Gonçalves",
      "jobTitle": "Administrator",
      "phone": "62995627245",
      "email": "contato@nobrecamarins.com",
      "isPrimary": true
    }
  ],
  "addresses": [
    {
      "type": "BILLING",
      "street": "Avenida Exemplo",
      "number": "500",
      "neighborhood": "Centro",
      "city": "Goiânia",
      "state": "GO",
      "zipCode": "74000000",
      "country": "Brazil",
      "isPrimary": true
    }
  ],
  "documents": [
    {
      "type": "CNPJ",
      "fileUrl": "https://example.com/documents/cnpj.pdf",
      "fileName": "cnpj.pdf",
      "mimeType": "application/pdf"
    },
    {
      "type": "STATE_REGISTRATION",
      "fileUrl": "https://example.com/documents/state-registration.pdf",
      "fileName": "state-registration.pdf",
      "mimeType": "application/pdf"
    }
  ]
}
```

## Success Response Example

```json
{
  "id": "client-uuid",
  "name": "Thaynara Gonçalves",
  "clientType": "INDIVIDUAL",
  "tradeName": null,
  "documentNumber": "04150008159",
  "stateRegistration": null,
  "municipalRegistration": null,
  "notes": null,
  "createdAt": "2026-07-01T00:00:00.000Z",
  "updatedAt": "2026-07-01T00:00:00.000Z",
  "contacts": [
    {
      "id": "contact-uuid",
      "clientId": "client-uuid",
      "type": "PRIMARY",
      "name": null,
      "jobTitle": null,
      "phone": "62995627245",
      "email": "thaynara@example.com",
      "notes": null,
      "isPrimary": true,
      "createdAt": "2026-07-01T00:00:00.000Z",
      "updatedAt": "2026-07-01T00:00:00.000Z"
    }
  ],
  "addresses": [],
  "documents": []
}
```

## Validation Error Response

```http
400 Bad Request
```

Example for an unsupported field:

```json
{
  "error": "Erro de validação",
  "issues": [
    {
      "code": "unrecognized_keys",
      "keys": ["cpf"],
      "path": [],
      "message": "Campo \"cpf\" não é aceito"
    }
  ]
}
```

## Frontend Notes

- Do not send `clientId` inside `contacts`, `addresses`, or `documents` for this endpoint.
- The backend creates the relationships automatically.
- Unknown fields are rejected.
- Use `documentNumber` for CPF or CNPJ.
- Use `clientType` with `INDIVIDUAL` or `COMPANY`.
- For uploaded documents, upload the file to storage first, then send the URL in `fileUrl`.
- Arrays `contacts`, `addresses`, and `documents` are optional.
- Use `isPrimary: true` to mark the main contact or address.
