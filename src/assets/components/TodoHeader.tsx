import React from 'react'

export default function TodoHeader() {
  return (
    <div className="text-white text-center flex flex-row items-center gap-3 px-4">
      <div className="text-2xl font-bold">Todo App</div>
      <div>({new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })})</div>
    </div>
  )
}
