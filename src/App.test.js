import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders header title", () => {
  render(<App />);
  const titleElement = screen.getByText(/Employee Management System/i);
  expect(titleElement).toBeInTheDocument();
});
