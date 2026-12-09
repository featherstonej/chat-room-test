import './header.css'
import MainMenu from '../menu/main-menu'

const Header = () => {
  return (
    <header className="header">
      <h1>Chat Room</h1>
      <MainMenu />
    </header>
  )
}

export default Header