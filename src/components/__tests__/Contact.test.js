import { render,screen } from "@testing-library/react";
import Contact from "../Contact";
import "@testing-library/jest-dom";


describe("Contact us Page Test Case", () => {
   
    test("Should load contact us component", () => {
        render(<Contact/>);
        const heading = screen.getByRole("heading");
        //assertion
        expect(heading).toBeInTheDocument()
    });
    
    test("Shoud load button inside the button component",() => {
        render(<Contact/>);
        const button = screen.getByRole("button");
        
        //assertion
        expect(button).toBeInTheDocument();
    })
    
    test("should load input name inside the contact component", ()=> {
        render(<Contact/>);
        const InputName = screen.getByPlaceholderText("Name");
    
        //Assertion
        expect(InputName).toBeInTheDocument();
    
    })
    
    test("should load 2 input field or not in the contact component", () => {
        render(<Contact/>);
        //querying
        const inputBoxes = screen.getAllByRole("textbox");
    
        //Assertion
        expect(inputBoxes).toBe(1);
    
    })

})
