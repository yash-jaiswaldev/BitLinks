## System Architecture

```mermaid
flowchart LR
    subgraph Client ["Browser / Client"]
        U1["/shorten (Create Form)"]
        U2["/shorturl (Open Short Link)"]
    end

    subgraph NextJS ["Next.js App Router"]
        API["POST /api/generate"]
        DYN["app/[shorturl]/page.js"]
        LIB["lib/mongodb.js"]
    end

    subgraph Database ["Database"]
        DB[("MongoDB")]
    end

    U1 -->|"1. Long URL + Custom Alias"| API
    API --> LIB
    LIB -->|"2. Save Mapping"| DB

    U2 -->|"3. Request Alias"| DYN
    DYN --> LIB
    LIB -->|"4. Fetch Original URL"| DB
    DYN -->|"5. Redirect"| DEST["Destination Website"]
```