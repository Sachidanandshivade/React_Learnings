import {render,screen, fireEvent} from "@testing-library/react";
import Header from "../Header";
import "@testing-library/jest-dom";
import {MemoryRouter} from "react-router-dom";

it("should load header component with a login button", () =>{
    render(
    <MemoryRouter>
        <Header/>
    </MemoryRouter>
    
);
const loginButton = screen.getByRole("button", {
        name: "Login"
    });

    expect(loginButton).toBeInTheDocument();

});

it("should change the login button to logout", () =>{
    render(
    <MemoryRouter>
        <Header/>
    </MemoryRouter>
    
);
const loginButton = screen.getByRole("button", {
        name: "Login"
    });

    fireEvent.click(loginButton);

    const logoutButton = screen.getByRole("button", {name:"LogOut"});

    expect(logoutButton).toBeInTheDocument();

});