import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

test("renders portfolio and navigates pages", () => {
  render(<App />);
  expect(screen.getByRole("heading", { name: /lovepreet singh/i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /^work$/i }));
  expect(screen.getByRole("heading", { name: /^work$/i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /^skills$/i }));
  expect(screen.getByRole("heading", { name: /^skills$/i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /^resources$/i }));
  expect(screen.getByRole("heading", { name: /^resources$/i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /^developer setup$/i }));
  expect(screen.getByRole("heading", { name: /^developer setup$/i })).toBeInTheDocument();
});
