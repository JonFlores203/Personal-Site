import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { vi } from "vitest";
import App from "../App";
import PhotoGallery from "../components/PhotoGallery";

beforeEach(() => {
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
  window.scrollTo = vi.fn();
  Element.prototype.scrollIntoView = vi.fn();
});

it("opens thumbnails, wraps through photos and returns focus on close", async () => {
  render(<PhotoGallery photos={[
    { src: "new.jpg", caption: "New", alt: "Latest image" },
    { src: "old.jpg", caption: "Old", alt: "Earlier image", note: "A memory" },
  ]} />);
  expect(screen.getByAltText("Latest image")).toBeVisible();
  const thumbnail = screen.getByRole("button", { name: "Open Old" });
  fireEvent.click(thumbnail);
  expect(screen.getByRole("dialog", { name: "Old" })).toHaveAccessibleDescription("A memory");
  fireEvent.keyDown(screen.getByRole("dialog"), { key: "ArrowRight" });
  expect(screen.getByRole("dialog", { name: "New" })).toBeVisible();
  fireEvent.click(screen.getByLabelText("Close photo"));
  await waitFor(() => expect(thumbnail).toHaveFocus());
  fireEvent.click(screen.getByLabelText("Previous photo"));
  fireEvent.click(screen.getByLabelText("Enlarge Old"));
  fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
});

it("opens a shared journal link under the Pages repository path", async () => {
  history.replaceState(null, "", "/Personal-Site/#/blogs/thefirst");
  render(<App />);
  expect(screen.getByRole("heading", { name: "My first blog" })).toBeVisible();
  fireEvent.click(screen.getByRole("link", { name: "Photos" }));
  await waitFor(() => expect(Element.prototype.scrollIntoView).toHaveBeenCalled());
  expect(location.pathname).toBe("/Personal-Site/");
  expect(location.hash).toBe("#/#photography");
  expect(screen.getByAltText(/curved facade/)).toBeVisible();
});

it("opens project notes from home", async () => {
  history.replaceState(null, "", "/Personal-Site/");
  render(<App />);
  fireEvent.click(screen.getByText(/Project notes/));
  expect(await screen.findByRole("heading", { name: "MeadMetrics" })).toBeVisible();
  expect(location.hash).toBe("#/projects/meadmetrics");
});
