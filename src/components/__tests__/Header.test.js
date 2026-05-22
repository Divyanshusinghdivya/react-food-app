import Header from "../Header"
import { fireEvent, render,screen } from "@testing-library/react"
import { Provider } from "react-redux"
import { BrowserRouter } from "react-router-dom"
import "@testing-library/jest-dom";

test("should load header component with login button",() => {

    render(
        <BrowserRouter>     
            <Provider>
                <Header/>
            </Provider>
        </BrowserRouter>

    )
    const loginButton =  screen.getByRole("button",{name:"Login"});
    //const loginButton = screen.getByText("login");
    expect(loginButton).toBeInTheDocument();


})



test("shoud chnage Login Button to Logout Button on Click", ()=> {
    
    render(
        <BrowserRouter>     
            <Provider>
                <Header/>
            </Provider>
        </BrowserRouter>

    )

    const LoginButton = screen.getByRole("button",{name:"login"});
    fireEvent.click(LoginButton);

    const logoutButton = screen.getByRole("button",{name:"Logout"});
    expect(logoutButton).toBeInTheDocument();
})