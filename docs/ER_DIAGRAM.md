# HostelEase Database Design

```mermaid
erDiagram
  USER ||--o{ ROOM : occupies
  USER ||--o{ COMPLAINT : reports
  ROOM ||--o{ COMPLAINT : has

  USER {
    ObjectId _id
    string name
    string email
    string password
    string role
  }

  ROOM {
    ObjectId _id
    string block
    string roomNumber
    number capacity
    ObjectId[] occupants
    string status
  }

  COMPLAINT {
    ObjectId _id
    ObjectId student
    ObjectId room
    string category
    string title
    string description
    string priority
    string status
    date createdAt
  }






```markdown
## Relationships

- Rooms contain student occupants.
- Students can report multiple complaints.
- Each complaint belongs to one student and one room.

## Indexes and aggregation

- Room has a unique index on block and room number.
- Complaint has an index on status and creation date.
- Dashboard aggregation groups complaints by status and calculates room occupancy.