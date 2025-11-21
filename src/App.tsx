import {type ChangeEvent, useEffect, useState} from 'react'

const App: React.FC = () => {

    const [name, setName] = useState<string>('')
    const [nickname, setNickname] = useState<string>('')

    useEffect(() => {
        console.log("컴포넌트가 랜더링 될때마다 특정작업을 수행합니다.")
        console.log("name", name)
        console.log("nickname", nickname)
    }, [])

    useEffect(() => {
        console.log("name 값이 변할때 수행합니다.")
        console.log("name", name)
        console.log("nickname", nickname)
    }, [name])

    return (
        <div>
            <input type="text" value={name} onChange={(event: ChangeEvent<HTMLInputElement>) => {
                setName(event.target.value)
            }}/>
            <input type="text" value={nickname} onChange={(event) => {
                setNickname(event.target.value)
            }}/>

            <div>
                <b>이름: {name}</b><br></br>
                <b>별명: {nickname}</b>
            </div>
        </div>
    )
}

export default App
