import React from 'react'
import { useRecoilState } from 'recoil'
import { counterState } from '../state/counterState'

export default function Button() {

    const [count, setCount] = useRecoilState(counterState)

  return (
    <div>
       {/* <p>{count}</p> */}
      <button onClick={() => setCount(count + 1)}>Tăng</button>
    </div>
  )
}
