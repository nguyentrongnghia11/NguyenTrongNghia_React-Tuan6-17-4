import React from 'react'
import { useRecoilState, useResetRecoilState } from 'recoil'
import { userState } from '../state/counterState'
export default function LoginForm() {
    const [user, setUser] = useRecoilState(userState)

    const handleOnChange = (e) => {
        const { name, value } = e.target
        setUser({
            ...user,
            [name]: value
        })
        console.log(user);
    }

    const handleLogin = () => {
        console.log(user)
        if (user.username === "admin" && user.password === "admin") {           
            alert("Login success")
        } else {
            setUser (null)
            alert("Login failed")
        }
    }
    return (
        <div>
            <input type="text" name='username' placeholder='username' onChange={handleOnChange} />
            <input type="text" name='password' placeholder='password' onChange={handleOnChange} />
            <button onClick={handleLogin}>Login</button>
        </div>
    )
}
