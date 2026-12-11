const express = require("express");
const mongoose = require("mongoose");
const app = express();
app.use(express.json());

const posts = mongoose.model("Post", new mongoose.Schema({ _id: Number, content: String }, { versionKey: false }), "posts");
const comments = mongoose.model("Comment", new mongoose.Schema({ _id: Number, postId: Number, content: String }, { versionKey: false }), "comments");
const counters = mongoose.model("Counter", new mongoose.Schema({ _id: String, value: Number }, { versionKey: false }), "counters");

async function nextId(name) {
    const counter = await counters.findOneAndUpdate({ _id: name }, { $inc: { value: 1 } }, { upsert: true, new: true });
    return counter.value;
}

app.get("/posts", async (request, result) => {
    result.json(await posts.find());
});

app.get("/posts/:id", async (request, result) => {
    const post = await posts.findById(Number(request.params.id));
    if (!post) return result.status(404).json({ message: "Post not found" });
    result.json(post);
});

app.post("/posts", async (request, result) => {
    const post = { _id: await nextId("posts"), content: request.body.content };
    await posts.create(post);
    result.json(post);
});

app.put("/posts/:id", async (request, result) => {
    const post = await posts.findOneAndUpdate(
        { _id: Number(request.params.id) }, { $set: { content: request.body.content } }, { new: true }
    );
    if (!post) return result.status(404).json({ message: "Post not found" });
    result.json(post);
});

app.delete("/posts/:id", async (request, result) => {
    const id = Number(request.params.id);
    const deleted = await posts.deleteOne({ _id: id });
    if (!deleted.deletedCount) return result.status(404).json({ message: "Post not found" });
    await comments.deleteMany({ postId: id });
    result.json({ message: "Deleted successfully" });
});

app.get("/posts/:id/comments", async (request, result) => {
    const id = Number(request.params.id);
    if (!await posts.findById(id)) return result.status(404).json({ message: "Post not found" });
    result.json(await comments.find({ postId: id }));
});

app.post("/posts/:id/comments", async (request, result) => {
    const id = Number(request.params.id);
    if (!await posts.findById(id)) return result.status(404).json({ message: "Post not found" });
    const comment = { _id: await nextId("comments"), postId: id, content: request.body.content };
    await comments.create(comment);
    result.json(comment);
});

mongoose.connect("mongodb://127.0.0.1:27018", { dbName: "cse343la4" }).then(() => {
    app.listen(3000, () => console.log("Server running on port 3000"));
});