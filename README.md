# Blog Post API Development

A lightweight Express.js RESTful API built for managing blog posts, featuring request validation and proper HTTP status code handling.

## 🚀 Features

- **Create Blog Post (`POST /posts`)**: Accepts title, content, and author with strict server-side validation.
- **Get Blog Post by ID (`GET /posts/:id`)**: Retrieves a post matching the specified ID.
- **Validation**:
  - `title`: String, required, minimum 3 characters.
  - `content`: String, required, minimum 10 characters.
  - `author`: String, required.
- **Proper HTTP Status Codes**: Returns `201 Created`, `200 OK`, `400 Bad Request`, and `404 Not Found` with clear error messages.

---

## 🛠️ Tech Stack

- **Node.js**
- **Express.js**

---

## 📦 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed on your system.

### Installation

1. Clone the repository:
   ```bash
   git clone <YOUR_REPOSITORY_URL>
   cd blog-api


## 📸 API Testing Screenshots

### POST /posts Response (201 Created)
<img width="1438" height="894" alt="post_get-api" src="https://github.com/user-attachments/assets/c8959461-2b64-4eb3-9afc-a278da5a0fe6" />


### GET /posts/:id Response (200 OK)
 <img width="1442" height="892" alt="get_get-api" src="https://github.com/user-attachments/assets/950290e9-1fd5-4787-bc9d-f8c2108e66fb" />
 
