import {render, screen} from "@testing-library/react";
import Contact from "../Contact.jsx";
import "@testing-library/jest-dom";

describe("Contact Us page Test Case", () => {


test("testing contact page", () => {
    render(<Contact />);

    const heading = screen.getByRole("heading");

    expect(heading).toBeInTheDocument();
})

});