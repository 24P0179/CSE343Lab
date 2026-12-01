## Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET`| `/posts` | Get all posts |
| `GET`| `/posts/:id` | Get a post by ID |
| `POST` | `/posts` | Create a post (`{ "content": "..." }`) |
| `PUT`| `/posts/:id` | Update a post (`{ "content": "..." }`) |
| `DELETE` | `/posts/:id` | Delete a post and its comments |
| `GET` | `/posts/:id/comments` | Get a post’s comments |
| `POST` | `/posts/:id/comments` | Add a comment (`{ "content": "..." }`) |
