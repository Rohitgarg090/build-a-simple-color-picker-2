erDiagram
    "auth.users" {
        UUID id PK
        TEXT email
        TEXT name
    }

    ColorSelection {
        UUID id PK
        UUID userId FK "auth.users"
        VARCHAR(7) hexValue
        VARCHAR(15) rgbValue
        TEXT name
        TIMESTAMP createdAt
        TIMESTAMP updatedAt
    }

    "auth.users" ||--o{ ColorSelection : "saves"