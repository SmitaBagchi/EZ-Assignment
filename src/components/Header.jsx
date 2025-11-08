import React, {useState, useEffect} from 'react'
export default function Header(){
  const [solid, setSolid] = useState(false)
  useEffect(()=> {
    const onScroll = () => setSolid(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return ()=> window.removeEventListener('scroll', onScroll)
  },[])
  return (
    <header className={`site-header ${solid ? 'solid' : ''}`}>
      <div className="container header-inner">
        <div className="logo">EZ<span>Labs</span></div>
        <nav className="nav">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  )
}
