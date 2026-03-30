import { useReducer } from "react"

const initialState = { theme: "light" }

function reducer(state, action) {
  if (action.type === "TOGGLE_THEME") {
    return { theme: state.theme === "light" ? "dark" : "light" }
  }
  return state
}

function App() {
  const [state, usestates] = useReducer(reducer, initialState)

  const isDark = state.theme === "dark"

  return (
    <div style={{
      height: "100vh",
      backgroundColor: isDark ? "#000000" : "#ffffff",
      color: isDark ? "#ffffff" : "#000000",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
      transition: "0.5s"
    }}>
      <h1>
        {isDark ? " Dark Mode" : " Light Mode"}
      </h1>

      <button
        onClick={() => usestates({ type: "TOGGLE_THEME" })}
        style={{
          padding: "10px 20px",
          marginTop: "10px",
          backgroundColor: isDark ? "#ffffff" : "#000000",
          color: isDark ? "#000000" : "#ffffff",
          border: "none",
          cursor: "pointer"
        }}
      >
        Change Background
      </button>
    </div>
  )
}

export default App