import React from 'react'
import { useResetRecoilState } from 'recoil'
import { userState } from '../state/counterState'
import { useRecoilState } from 'recoil'

export default function SubApp() {
    const [user, setUser] = useRecoilState(userState)

    console.log(user)

    return (
        <div>
{user && user.username && user.password ? <h2>{user.username}</h2> : "Vui lòng đăng nhập"}        </div>
    )
}
