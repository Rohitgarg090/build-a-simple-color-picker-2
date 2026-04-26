import React from 'react'

interface CardProps {
  children: React.ReactNode
  className?: string
  padding?: string
  onClick?: () => void
}

export const Card: React.FC<CardProps> = ({ children, className = '', padding = '20px', onClick }) => {
  const style: React.CSSProperties = {
    backgroundColor: '#ffffff',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    padding,
    cursor: onClick ? 'pointer' : 'default',
  }
  return <div style={style} className={className} onClick={onClick}>{children}</div>
}