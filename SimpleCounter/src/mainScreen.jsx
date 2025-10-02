import "./index.css"
import React from "react"
export default function Main(){

    const [count,setCount] = React.useState(0)

    function increaseCount(){
        setCount(
            function (prevCount){
                return prevCount + 1
            }
        )
    }

    function decreaseCount(){
        setCount(count - 1)
    }

    return (
        <main className="counter">

                <h1 className="counter-title">Counter</h1>
                <div className="counter-display">{count}</div>
                <div className="counter-buttons">
                    <button className="btn" onClick={decreaseCount}>-</button>
                    <button className="btn" onClick={increaseCount}>+</button>
                </div>

        </main>
)
}