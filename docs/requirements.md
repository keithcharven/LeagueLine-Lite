# Requirements and Backlog

| ID | Epic | User story: "As a..." | MoSCoW | Acceptance criteria | Depends on |
|---|---|---|---|---|---|
| AUTH-01 | Accounts | user, I can register | Must | Duplicate email is rejected | - |
| AUTH-02 | Accounts | user, I can log in | Must | Wrong password shows an error | AUTH-01 |
| AUTH-03 | Accounts | organizer, I get organizer pages | Must | Others are blocked in the UI | AUTH-02 |
| LEAG-01 | Leagues | organizer, I can create and edit leagues | Must | Invalid input shows errors | AUTH-03 |
| LEAG-02 | Leagues | organizer, I can delete a league | Should | Confirmation appears first | LEAG-01 |
| LEAG-03 | Leagues | visitor, I can search and filter | Should | List matches the filters | LEAG-01 |
| TEAM-01 | Teams | manager, I can request to join | Must | Request starts as PENDING | LEAG-01 |
| TEAM-02 | Teams | organizer, I can approve or reject | Must | Capacity is not exceeded | TEAM-01 |
| FAN-01 | Fans | fan, I can view standings | Should | Approved teams ranked by wins | TEAM-02 |
| FAN-02 | Fans | user, I can bookmark leagues | Could | Stays after refresh | LEAG-01 |
| SEC-01 | Security | user, my password is protected | Must | Stored as a hash | AUTH-01 |
| SEC-02 | Security | organizer, only I can manage | Must | API rejects other roles | AUTH-02 |

## MVP
AUTH-01 to AUTH-03, LEAG-01, TEAM-01 and TEAM-02.