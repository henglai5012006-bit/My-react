import { Link } from "react-router-dom";

function Home({ posts, isLoggedIn }) {

  return (

    <div className="app">

      {/* Navbar */}

      <nav className="navbar">

        <h1>My Blog</h1>


        <div className="nav-buttons">

          {isLoggedIn ? (

            <Link to="/admin">
              <button className="admin-btn">
                Admin Portal
              </button>
            </Link>

          ) : (

            <Link to="/login">
              <button className="login">
                Login
              </button>
            </Link>

          )}


          <button className="register">
            Register
          </button>

        </div>

      </nav>


      {/* Blog */}

      <main className="container">

        <div className="blog-grid">

          {posts.map((post) => (

            <div
              className="card"
              key={post.id}
            >

              <img
                src={post.image}
                alt={post.title}
              />


              <div className="card-content">

                <h2>
                  {post.title}
                </h2>

                <p>
                  {post.description}
                </p>


                <div className="card-footer">

                  <span>
                    {post.date}
                  </span>

                  <button>
                    Read More →
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </main>

    </div>

  );
}

export default Home;