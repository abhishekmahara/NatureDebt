import { Link } from "react-router-dom"

export const Navbar = () => {
  return (
    <div>
      <nav style={{
        display: "flex",
        gap: "20px",
        padding: "10px",
        borderBottom: "1px solid #ccc",
        marginBottom: "20px",}}>
            <Link to="/">Home</Link>
            <Link to="/dashboard">Dashboard</Link>

      </nav>
    </div>
  )
}


