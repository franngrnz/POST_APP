import { useEffect, useState } from "react";
import axios from "axios";
import {
  Container,
  TextField,
  Button,
  Card,
  CardContent,
  Typography,
  Stack,
} from "@mui/material";

const API_URL = "http://localhost:5000/posts";

function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);

  const fetchPosts = async () => {
    try {
      const res = await axios.get(API_URL);
      setPosts(res.data);
    } catch (err) {
      console.error("Error fetching posts");
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Title and content required");
      return;
    }

    try {
      if (editingId) {
        const res = await axios.put(`${API_URL}/${editingId}`, {
          title,
          content,
        });
        setPosts(posts.map((p) => (p._id === editingId ? res.data : p)));
        setEditingId(null);
      } else {
        const res = await axios.post(API_URL, { title, content });
        setPosts([res.data, ...posts]);
      }

      setTitle("");
      setContent("");
    } catch {
      alert("Error saving post");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this post?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      setPosts(posts.filter((p) => p._id !== id));
    } catch {
      alert("Error deleting post");
    }
  };

  const handleEdit = (post) => {
    setEditingId(post._id);
    setTitle(post.title);
    setContent(post.content);
  };

  return (
    <Container
      maxWidth="sm"
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        pt: 6,
        pb: 6,
      }}
    >
      <Typography
        variant="h3"
        sx={{
          mb: 4,
          fontWeight: 700,
          color: "#5A8FFF",
          textShadow: "0 0 10px rgba(90, 143, 255, 0.5)",
        }}
      >
        Blog Posts
      </Typography>

      {/* Form Card */}
      <Card
        sx={{
          width: "100%",
          background: "rgba(20, 20, 40, 0.65)",
          backdropFilter: "blur(10px)",
          borderRadius: 4,
          boxShadow: "0 8px 25px rgba(0, 0, 0, 0.6)",
          mb: 4,
          p: 1,
          border: "1px solid rgba(255, 255, 255, 0.08)",
        }}
      >
        <CardContent>
          <Typography
            variant="h6"
            sx={{
              mb: 2,
              fontWeight: 600,
              color: "#8FB3FF",
              textAlign: "center",
            }}
          >
            {editingId ? "Edit Post" : "Create New Post"}
          </Typography>

          <form onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField
                label="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                fullWidth
                InputLabelProps={{ style: { color: "#9aa0b4" } }}
                InputProps={{
                  style: { color: "#fff" },
                }}
              />

              <TextField
                label="Content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                fullWidth
                multiline
                rows={3}
                InputLabelProps={{ style: { color: "#9aa0b4" } }}
                InputProps={{
                  style: { color: "#fff" },
                }}
              />

              <Button
                type="submit"
                variant="contained"
                sx={{
                  backgroundColor: "#5A8FFF",
                  ":hover": { backgroundColor: "#3A6FE0" },
                  py: 1.2,
                  fontWeight: 600,
                  borderRadius: 3,
                  boxShadow: "0 0 15px rgba(90, 143, 255, 0.3)",
                }}
              >
                {editingId ? "Update" : "Create"}
              </Button>

              {editingId && (
                <Button
                  variant="outlined"
                  onClick={() => {
                    setEditingId(null);
                    setTitle("");
                    setContent("");
                  }}
                  sx={{
                    borderColor: "#5A8FFF",
                    color: "#5A8FFF",
                    borderRadius: 3,
                    ":hover": { borderColor: "#3A6FE0", color: "#3A6FE0" },
                  }}
                >
                  Cancel
                </Button>
              )}
            </Stack>
          </form>
        </CardContent>
      </Card>

      {/* Posts */}
      <Stack spacing={2} sx={{ width: "100%" }}>
        {posts.map((post) => (
          <Card
            key={post._id}
            sx={{
              background: "rgba(25, 25, 45, 0.7)",
              backdropFilter: "blur(10px)",
              borderRadius: 4,
              p: 1,
              border: "1px solid rgba(255, 255, 255, 0.07)",
              boxShadow: "0 6px 20px rgba(0, 0, 0, 0.5)",
            }}
          >
            <CardContent>
              <Typography
                variant="h6"
                sx={{ color: "#fff", fontWeight: 600, mb: 1 }}
              >
                {post.title}
              </Typography>

              <Typography sx={{ color: "#c7c7c7", mb: 2 }}>
                {post.content}
              </Typography>

              <Stack direction="row" spacing={3}>
                <Button
                  variant="text"
                  sx={{ color: "#8FB3FF", fontWeight: 500 }}
                  onClick={() => handleEdit(post)}
                >
                  Edit
                </Button>

                <Button
                  variant="text"
                  sx={{ color: "#FF7878", fontWeight: 500 }}
                  onClick={() => handleDelete(post._id)}
                >
                  Delete
                </Button>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Container>
  );
}

export default App;
