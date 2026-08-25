const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// In-memory array storage for posts[cite: 1]
const posts = [];
let currentId = 1;

// 1. POST /posts - Create a new blog post[cite: 1]
app.post('/posts', (req, res) => {
    const { title, content, author } = req.body; //[cite: 1]

    // Request Validation[cite: 1]
    if (!title || typeof title !== 'string' || title.trim().length < 3) {
        return res.status(400).json({ 
            error: "Validation Error: 'title' is required and must be at least 3 characters long." 
        });
    }

    if (!content || typeof content !== 'string' || content.trim().length < 10) {
        return res.status(400).json({ 
            error: "Validation Error: 'content' is required and must be at least 10 characters long." 
        });
    }

    if (!author || typeof author !== 'string' || author.trim().length === 0) {
        return res.status(400).json({ 
            error: "Validation Error: 'author' is required." 
        });
    }

    // Create new post object[cite: 1]
    const newPost = {
        id: currentId++,
        title: title.trim(),
        content: content.trim(),
        author: author.trim(),
        createdAt: new Date().toISOString()
    };

    posts.push(newPost);
    return res.status(201).json(newPost); //[cite: 1]
});

// 2. GET /posts/:id - Retrieve a blog post by ID[cite: 1]
app.get('/posts/:id', (req, res) => {
    const postId = parseInt(req.params.id, 10);
    const post = posts.find(p => p.id === postId);

    if (!post) {
        return res.status(404).json({ error: "Post not found." }); //[cite: 1]
    }

    return res.status(200).json(post); //[cite: 1]
});

// Start Server
app.listen(PORT, () => {
    console.log(`Blog API running on http://localhost:${PORT}`);
});