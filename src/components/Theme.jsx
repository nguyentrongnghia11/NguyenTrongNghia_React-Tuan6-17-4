import React from 'react'
import { useRecoilState } from 'recoil'
import { toggleState } from '../state/counterState'
export default function Theme() {

    const [toggle, setToggle] = useRecoilState(toggleState)

  return (
    <>
     <div className="themem" style={{width: 200, height: 100, backgroundColor: toggle ? "red" : "green"}}></div>
      <button onClick={() => setToggle(!toggle)} style={{width: 100, height: 50, marginTop: 50}}>Change theme</button>
    </>
  )
}
