import { useState } from "react"

function App() {
  const [ans,calculateAns] = useState("");
  const [num1,setnum1] = useState("");
  const [num2 , setnum2] = useState("");
  
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-white flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md border-4 border-pink-300">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-pink-500 mb-2">Calculator</h1>
            <p className="text-pink-300 text-sm">Let's do some girl math!</p>
          </div>

          {/* Display */}
          <div className="bg-gradient-to-r from-pink-100 to-pink-50 rounded-2xl p-6 mb-8 border-3 border-pink-200">
            <p className="text-right text-3xl font-bold text-pink-600 break-words">
              {ans || "0"}
            </p>
          </div>

          {/* Input Fields */}
          <div className="space-y-4 mb-8">
            <input 
              type="text" 
              placeholder='First number' 
              value={num1} 
              onChange={(e)=> setnum1(Number(e.target.value))}
              className="w-full px-4 py-3 rounded-xl border-3 border-pink-300 focus:border-pink-500 focus:outline-none text-lg font-semibold text-pink-700 placeholder-pink-300 transition"
            />
            <input 
              type="text" 
              placeholder='Second number'
              value={num2} 
              onChange={(e)=>{setnum2(Number(e.target.value))}}
              className="w-full px-4 py-3 rounded-xl border-3 border-pink-300 focus:border-pink-500 focus:outline-none text-lg font-semibold text-pink-700 placeholder-pink-300 transition"
            />
          </div>

          {/* Buttons Grid */}
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={(e)=>{calculateAns(num1+num2)}}
              className="bg-gradient-to-br from-pink-400 to-pink-500 hover:from-pink-500 hover:to-pink-600 text-white font-bold py-4 px-6 rounded-2xl text-2xl shadow-lg transform hover:scale-105 transition active:scale-95"
            >
              ➕
            </button>
            <button 
              onClick={(e)=>{calculateAns(num1-num2)}}
              className="bg-gradient-to-br from-pink-400 to-pink-500 hover:from-pink-500 hover:to-pink-600 text-white font-bold py-4 px-6 rounded-2xl text-2xl shadow-lg transform hover:scale-105 transition active:scale-95"
            >
              ➖
            </button>
            <button 
              onClick={(e)=>{calculateAns(num1*num2)}}
              className="bg-gradient-to-br from-pink-400 to-pink-500 hover:from-pink-500 hover:to-pink-600 text-white font-bold py-4 px-6 rounded-2xl text-2xl shadow-lg transform hover:scale-105 transition active:scale-95"
            >
              ✖️
            </button>
            <button 
              onClick={(e)=>{calculateAns(num1/num2)}}
              className="bg-gradient-to-br from-pink-400 to-pink-500 hover:from-pink-500 hover:to-pink-600 text-white font-bold py-4 px-6 rounded-2xl text-2xl shadow-lg transform hover:scale-105 transition active:scale-95"
            >
              ➗
            </button>
          </div>

          {/* Clear Button */}
          <button 
            onClick={() => {calculateAns(""); setnum1(""); setnum2("");}}
            className="w-full mt-6 bg-white border-3 border-pink-300 hover:bg-pink-50 text-pink-500 font-bold py-3 px-6 rounded-2xl transition transform hover:scale-105"
          >
            🔄 Clear
          </button>

          {/* Footer */}
          <p className="text-center text-pink-300 text-xs mt-6">Made with 💗</p>
        </div>
      </div>
    </>
  )
}

export default App
