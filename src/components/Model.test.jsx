import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import Model from "./Model";

const view = vi.hoisted(() => ({ fails: false }));

// jsdom has no WebGL: the stand-in shows what the 3D part is told to draw
vi.mock("@react-three/fiber", () => ({ Canvas: () => null }));
vi.mock("./ModelView", () => ({
  default: ({ groupRef, gsapType, item }) => {
    if (view.fails) throw new Error("the model does not load");
    return (
      <div id={gsapType} ref={() => void (groupRef.current = { rotation: {} })}>
        {gsapType} {item.color[0]}
      </div>
    );
  },
}));

afterEach(() => {
  cleanup();
  view.fails = false;
  vi.restoreAllMocks();
});

test("the blue button colours the phone blue and shows its name", () => {
  render(<Model />);
  const blue = screen.getByRole("button", { name: "iPhone 15 Pro in Blue Titanium" });
  expect(blue.getAttribute("aria-pressed")).toBe("false");

  fireEvent.click(blue);

  expect(blue.getAttribute("aria-pressed")).toBe("true");
  expect(screen.getByText("iPhone 15 Pro in Blue Titanium")).toBeTruthy();
  expect(screen.getByText("view1 #53596E")).toBeTruthy();
});

test('the 6.7" button picks the large phone', () => {
  render(<Model />);
  const small = screen.getByRole("button", { name: '6.1"' });
  const large = screen.getByRole("button", { name: '6.7"' });
  expect(small.getAttribute("aria-pressed")).toBe("true");

  fireEvent.click(large);

  expect(small.getAttribute("aria-pressed")).toBe("false");
  expect(large.getAttribute("aria-pressed")).toBe("true");
});

test("the section stays and says so when the 3D part fails", () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  view.fails = true;
  render(<Model />);
  expect(screen.getByRole("heading", { name: "Take a closer look." })).toBeTruthy();
  expect(screen.getByText(/3D model could not load/)).toBeTruthy();
});
