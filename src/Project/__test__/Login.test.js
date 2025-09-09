import{ render,screen } from "@testing-library/react"
import Login from "../axios/Login"

test("Page is Render",()=>{
render(<Login/>)
expect(screen.findByText(/Login/)).toBeInTheDocument();                                                                                                            
})
