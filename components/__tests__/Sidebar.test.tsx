import { render, screen, fireEvent } from "@testing-library/react";
import Sidebar from "../Sidebar";

describe("Sidebar", () => {
  it("renders the sidebar with logo and navigation items", () => {
    render(<Sidebar isOpen={true} />);

    expect(screen.getByText("3Line")).toBeInTheDocument();
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Dashboard")).toBeInTheDocument();
    expect(screen.getByText("Settings")).toBeInTheDocument();
  });

  it("highlights the active navigation item", () => {
    render(<Sidebar isOpen={true} />);

    const settingsLink = screen.getByText("Settings").closest("a");
    expect(settingsLink).toHaveClass("bg-[#F9FAFB]", "text-gray-900");
  });

  it("shows the dashboard badge", () => {
    render(<Sidebar isOpen={true} />);

    expect(screen.getByText("10")).toBeInTheDocument();
  });

  it("displays user profile information", () => {
    render(<Sidebar isOpen={true} />);

    expect(screen.getByText("Olivia Rhye")).toBeInTheDocument();
    expect(screen.getByText("olivia@untitledui.com")).toBeInTheDocument();
  });

  it("shows new features banner by default", () => {
    render(<Sidebar isOpen={true} />);

    expect(screen.getByText("New features available!")).toBeInTheDocument();
  });

  it("dismisses the new features banner when dismiss button is clicked", () => {
    render(<Sidebar isOpen={true} />);

    const dismissButton = screen.getByText("Dismiss");
    fireEvent.click(dismissButton);

    expect(
      screen.queryByText("New features available!")
    ).not.toBeInTheDocument();
  });

  it("renders search input", () => {
    render(<Sidebar isOpen={true} />);

    const searchInput = screen.getByPlaceholderText("Olivia Rhye");
    expect(searchInput).toBeInTheDocument();
  });

  it("hides sidebar on mobile when isOpen is false", () => {
    const { container } = render(<Sidebar isOpen={false} />);

    const sidebar = container.querySelector("aside");
    expect(sidebar).toHaveClass("-translate-x-full");
  });
});
