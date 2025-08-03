import { useEffect, useState } from 'react'

export default function MousePosition() {
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMove = (e) => {
    setPosition({ x: e.clientX, y: e.clientY })
    console.log('Updating state')
  }

  useEffect(() => {
    window.addEventListener('pointermove', handleMove)

    return () => {
      console.log('Unmounted')
      window.removeEventListener('pointermove', handleMove)
    }
  }, [window.screenX, window.screenY])

  return (
    <div
      className={`fixed p-3.5 bg-black text-white rounded-lg shadow text-sm font-semibold `}
      style={{
        top: position.y,
        left: position.x,
        zIndex: '2147483647',
      }}
    >
      <div className="w-l h-l p-5">
        <div>
          X position: <strong>{position.x.toFixed(2)}</strong>
        </div>
        <div>
          Y position:<strong>{position.y.toFixed(2)}</strong>
        </div>
      </div>
    </div>
  )
}
