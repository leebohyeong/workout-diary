import React from 'react'
import './Header.css'

const Header = ({title, leftChild, rightChild}) => {
  return (
    <header className='Header'>
      <h1>나의 운동 기록지</h1>
      <div className="Header__content">
        <div className="header_left">{leftChild}</div>
        <div className="header_center">{title}</div>
        <div className="header_right">{rightChild}</div>
      </div>
    </header>
  )
}

export default Header