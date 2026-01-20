import { Outlet } from "react-router-dom"

const MainLayout = () => {
  return (
    <div>
      <p>Navbar element</p>
      <Outlet />
    </div>
  )
}

export default MainLayout


