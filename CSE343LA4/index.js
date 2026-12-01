const express = require("express");
const app = express();
app.use(express.json());

let posts = [
    { id: 1, content: "Twitter" },
    { id: 2, content: "Node.js" }
];

let comments = [
    { id: 1, postId: 1, content: "Silly post!" },
    { id: 2, postId: 2, content: "Bad post!" },
    { id: 3, postId: 2, content: "Terrible post!" },
    { id: 4, postId: 1, content: "Abbhorent post!" },
    { id: 5, postId: 2, content: "Disgusting post!" },
    { id: 6, postId: 2, content: "Overrated post!" },
    { id: 7, postId: 2, content: "Useless post!" },
    { id: 8, postId: 1, content: "Dumb post!" },
    { id: 9, postId: 1, content: "Stupid post!" },
];

let nextPostId = 3;
let nextCommentId = 10;

app.get("/posts", (request, result) => {
    result.json(posts);
});


app.get("/posts/:id", (request, result) => {
    var id = Number(request.params.id);
    var post = posts.find(p => p.id === id);

    if (!post) {
        return result.status(404).json({ message: "Post not found" });
    }

    result.json(post);
});

app.post("/posts", (request, result) => {
    var post = {
        id: nextPostId++,
        content: request.body.content
    };

    posts.push(post);

    result.json(post);
});

app.put("/posts/:id", (request, result) => {
    var id = Number(request.params.id);
    var post = posts.find(p => p.id === id);

    if (!post) {
        return result.status(404).json({ message: "Post not found" });
    }

    post.content = request.body.content;

    result.json(post);
});

app.delete("/posts/:id", (request, result) => {
    var id = Number(request.params.id);
    var index = posts.findIndex(p => p.id === id);

    if (index === -1) {
        return result.status(404).json({ message: "Post not found" });
    }

    posts.splice(index, 1);

    // Delete associated comments
    comments = comments.filter(c => c.postId !== id);

    result.json({ message: "Deleted successfully" });
});

app.get("/posts/:id/comments", (request, result) => {
    var id = Number(request.params.id);
    var post = posts.find(p => p.id === id);

    if (!post) {
        return result.status(404).json({ message: "Post not found" });
    }

    var postComments = comments.filter(c => c.postId === id);

    result.json(postComments);
});

app.post("/posts/:id/comments", (request, result) => {
    var id = Number(request.params.id);
    var post = posts.find(p => p.id === id);

    if (!post) {
        return result.status(404).json({ message: "Post not found" });
    }

    var comment = {
        id: nextCommentId++,
        postId: id,
        content: request.body.content
    };

    comments.push(comment);

    result.json(comment);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});

