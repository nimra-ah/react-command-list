import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
  Navigate,
  Outlet,
  useNavigate,
  useParams,
  useLocation,
} from "react-router-dom";

function Layout() {
  return (
    <div>
      <h1>React Router Example</h1>

      <nav>
        <Link to="/">Home</Link> <NavLink to="/about">About</NavLink>{" "}
        <NavLink to="/user/123">User</NavLink>
      </nav>

      <hr />

      <Outlet />
    </div>
  );
}

function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Home Page</h2>

      <button onClick={() => navigate("/about")}>Go to About</button>
    </div>
  );
}

function About() {
  const location = useLocation();

  return (
    <div>
      <h2>About Page</h2>

      <p>Current URL: {location.pathname}</p>
    </div>
  );
}

function User() {
  const { id } = useParams();

  return (
    <div>
      <h2>User Page</h2>

      <p>User ID: {id}</p>
    </div>
  );
}

function NotFound() {
  return <h2>Page not found</h2>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/user/:id" element={<User />} />

          <Route path="/old-page" element={<Navigate to="/about" replace />} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
