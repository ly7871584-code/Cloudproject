
# CloudWise Architecture

```mermaid
flowchart TD
    A[User] --> B[Next.js Frontend]
    B --> C[Workload Input Form]
    C --> D[Recommendation Engine]
    C --> E[Cost Calculator]
    E --> F[Cloud Rate Card Config]
    E --> G[Monthly Cost Comparison]
    G --> H[Recharts Visualization]
    D --> I[Service Model Recommendation]
    D --> J[Deployment Model Recommendation]
```
