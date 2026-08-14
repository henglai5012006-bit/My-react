import { useState } from "react";
import { Link } from "react-router-dom";

function Admin({ posts, setPosts,  setIsLoggedIn }) {
  const [activePage, setActivePage] = useState("overview");

  const [newPost, setNewPost] = useState({
    title: "",
    description: "",
    date: "",
    image: "",
    author: "",
  });

  // -------------------------
  // ADD POST
  // -------------------------
  const handleChange = (e) => {
    setNewPost({
      ...newPost,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddPost = (e) => {
    e.preventDefault();

    if (
      !newPost.title ||
      !newPost.description ||
      !newPost.date ||
      !newPost.image ||
      !newPost.author
    ) {
      alert("Please fill in all fields.");
      return;
    }

    const post = {
      id: Date.now(),
      title: newPost.title,
      description: newPost.description,
      date: newPost.date,
      image: newPost.image,
      author: newPost.author,
    };

    setPosts([...posts, post]);

    setNewPost({
      title: "",
      description: "",
      date: "",
      image: "",
      author: "",
    });

    alert("Post added successfully!");

    setActivePage("overview");
  };

  // -------------------------
  // DELETE POST
  // -------------------------
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this post?"
    );

    if (confirmDelete) {
      setPosts(posts.filter((post) => post.id !== id));
    }
  };

  // -------------------------
  // STATISTICS
  // -------------------------

  const totalPosts = posts.length;

  const postsWithImages = posts.filter(
    (post) => post.image
  ).length;

  const authors = new Set(
    posts.map((post) => post.author || "Admin")
  );

  const latestDate =
    posts.length > 0
      ? posts[posts.length - 1].date
      : "-";

  return (
    <div className="admin-page">

      {/* ================= HEADER ================= */}

      <header className="admin-header">

        <div className="admin-logo">
          <Link to="/">Admin Portal</Link>

          <span className="close-admin">×</span>
        </div>

       <button
  className="logout-btn"
  onClick={() => {

    localStorage.removeItem("isLoggedIn");

    setIsLoggedIn(false);

  }}
>
  Logout
</button>

      </header>


      <div className="admin-layout">

        {/* ================= SIDEBAR ================= */}

        <aside className="admin-sidebar">

          <p className="sidebar-title">
            ADMIN MANAGEMENT
          </p>

          <button
            className={
              activePage === "overview"
                ? "sidebar-btn active"
                : "sidebar-btn"
            }
            onClick={() => setActivePage("overview")}
          >
            Admin Portal
          </button>

          <button
            className={
              activePage === "posts"
                ? "sidebar-btn active"
                : "sidebar-btn"
            }
            onClick={() => setActivePage("posts")}
          >
            Manage Posts
          </button>

        </aside>


        {/* ================= MAIN CONTENT ================= */}

        <main className="admin-content">

          {/* ================= OVERVIEW ================= */}

          {activePage === "overview" && (
            <>
              <div className="overview-header">

                <h2>Overview</h2>

                <button
                  className="manage-all-btn"
                  onClick={() => setActivePage("posts")}
                >
                  Manage All Posts
                </button>

              </div>


              {/* STATISTICS */}

              <div className="stats-grid">

                <div className="stat-card">

                  <span>
                    Total Published Posts
                  </span>

                  <strong className="blue-number">
                    {totalPosts}
                  </strong>

                </div>


                <div className="stat-card">

                  <span>
                    Authored by You
                  </span>

                  <strong className="green-number">
                    {authors.size}
                  </strong>

                </div>


                <div className="stat-card">

                  <span>
                    Posts with Images
                  </span>

                  <strong className="purple-number">
                    {postsWithImages}
                  </strong>

                </div>


                <div className="stat-card">

                  <span>
                    Latest Activity
                  </span>

                  <strong className="orange-number">
                    {latestDate}
                  </strong>

                </div>

              </div>


              {/* RECENT ACTIVITY */}

              <div className="activity-box">

                <div className="activity-header">

                  <h3>
                    Recent Blog Activity
                  </h3>

                  <span className="live-data">
                    LIVE DATA
                  </span>

                </div>


                <div className="table-container">

                  <table>

                    <thead>

                      <tr>
                        <th>Post Title</th>
                        <th>Author</th>
                        <th>Published Date</th>
                        <th>Action</th>
                      </tr>

                    </thead>

                    <tbody>

                      {posts.map((post) => (

                        <tr key={post.id}>

                          <td>
                            {post.title}
                          </td>

                          <td>
                            {post.author ||
                              "admin@gmail.com"}
                          </td>

                          <td>
                            {post.date}
                          </td>

                          <td>

                            <button
                              className="manage-btn"
                              onClick={() =>
                                setActivePage("posts")
                              }
                            >
                              Manage
                            </button>

                          </td>

                        </tr>

                      ))}

                    </tbody>

                  </table>

                </div>

              </div>
            </>
          )}


          {/* ================= MANAGE POSTS ================= */}

          {activePage === "posts" && (
            <>

              <div className="overview-header">

                <h2>Manage Posts</h2>

                <button
                  className="manage-all-btn"
                  onClick={() =>
                    setActivePage("overview")
                  }
                >
                  ← Back to Overview
                </button>

              </div>


              {/* ADD POST */}

              <div className="add-post-box">

                <h3>
                  Add New Post
                </h3>

                <form
                  onSubmit={handleAddPost}
                  className="admin-form"
                >

                  <div className="form-group">

                    <label>
                      Post Title
                    </label>

                    <input
                      type="text"
                      name="title"
                      placeholder="Enter post title"
                      value={newPost.title}
                      onChange={handleChange}
                    />

                  </div>


                  <div className="form-group">

                    <label>
                      Author
                    </label>

                    <input
                      type="text"
                      name="author"
                      placeholder="admin@gmail.com"
                      value={newPost.author}
                      onChange={handleChange}
                    />

                  </div>


                  <div className="form-group">

                    <label>
                      Published Date
                    </label>

                    <input
                      type="text"
                      name="date"
                      placeholder="7/25/2026"
                      value={newPost.date}
                      onChange={handleChange}
                    />

                  </div>


                  <div className="form-group">

                    <label>
                      Image URL
                    </label>

                    <input
                      type="text"
                      name="image"
                      placeholder="https://..."
                      value={newPost.image}
                      onChange={handleChange}
                    />

                  </div>


                  <div className="form-group full">

                    <label>
                      Description
                    </label>

                    <textarea
                      name="description"
                      placeholder="Enter post description"
                      value={newPost.description}
                      onChange={handleChange}
                    />

                  </div>


                  <button
                    type="submit"
                    className="add-post-button"
                  >
                    + Add Post
                  </button>

                </form>

              </div>


              {/* POST LIST */}

              <div className="manage-post-box">

                <h3>
                  All Posts
                </h3>

                {posts.map((post) => (

                  <div
                    className="manage-post-item"
                    key={post.id}
                  >

                    <div className="post-info">

                      <img
                        src={post.image}
                        alt={post.title}
                      />

                      <div>

                        <strong>
                          {post.title}
                        </strong>

                        <span>
                          {post.author ||
                            "admin@gmail.com"}
                        </span>

                        <small>
                          {post.date}
                        </small>

                      </div>

                    </div>


                    <button
                      className="delete-post-btn"
                      onClick={() =>
                        handleDelete(post.id)
                      }
                    >
                      Delete
                    </button>

                  </div>

                ))}

              </div>

            </>
          )}

        </main>

      </div>

    </div>
  );
}

export default Admin;