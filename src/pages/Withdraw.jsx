import AppLayout from "../components/layout/AppLayout.jsx"
import NavBar from "../components/ui/Navbar"
import SearchProvider from "../hooks/SearchProvider.jsx"

function Withdraw() {
  return (
    <SearchProvider>
      <NavBar />
      <AppLayout />
    </SearchProvider>

  )
}
export default Withdraw
