import { useState } from "react"

function Todo() {
    const [text,setText] = useState("")
    const [todo, setTodo] = useState([])

    function inputww(e) {
        setText(e.target.value)
    }

    function addTodo(){
        if(text.trim() == "") return;

        setTodo([...todo,text])
        setText("")
    }
  return (
    <div className="flex items-center h-[700px] justify-center">
      <div className="w-[350px] h-[440px] bg-[#e47aff] rounded-[16px] p-[30px]">
        <h2 className="text-[#fff] text-[24px] font-[600] mb-[20px] text-center">ToDo List</h2>

        <div className="flex items-center justify-between">
            <input type="text" placeholder="UserName..." onChange={inputww} />
            <button className="py-[6px] px-[10px] bg-none font-[500] rounded-[8px] border-[#fff] border-2" onClick={addTodo}>Submit</button>
        </div>
        
        <ul>
            {todo.map((item, index) => (
                <li key={index}>{item}</li>
            ))

            }
        </ul>
      </div>
    </div>
  )
}

export default Todo