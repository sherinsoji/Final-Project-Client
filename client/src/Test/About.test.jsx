import {it,describe,expect} from "vitest";
import React from "react";
import About from "../Components/About";
import { render,screen } from "@testing-library/react";
describe("About Component Testing", ()=>
{
    it("Should render the About components", ()=>
    {
        render(<About/>);
        const aboutEle = screen.getByRole("heading",{level:1});
        expect(aboutEle).toBeDefined()
    });
    it("Should have the text about", ()=>
    {
        render(<About/>);
        const text = screen.queryByText(/about/i);
        expect(text).toBeDefined()
    });
    it("Should have the image", ()=>
    {
        render(<About/>);
        const alt = screen.getByAltText('devimage');
        expect(alt).toBeTruthy();
    });
});