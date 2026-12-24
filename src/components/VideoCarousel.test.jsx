import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import VideoCarousel from "./VideoCarousel";

// jsdom plays no video: the stand-in notes which slide was asked to play and gives the browser's answer
let played;
let answer;

beforeEach(() => {
  played = [];
  answer = () => Promise.resolve();
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
  vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(function () {
    const slide = [...document.querySelectorAll("video")].indexOf(this) + 1;
    played.push(slide);
    return answer(slide);
  });
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const refuse = (name) => Promise.reject(new DOMException("", name));

test("plays the first slide without waiting for the other videos, and the button pauses it", async () => {
  render(<VideoCarousel />);
  await waitFor(() => expect(played).toEqual([1]), { timeout: 3000 });

  fireEvent.click(screen.getByRole("button", { name: "pause" }));

  expect(screen.getByRole("button", { name: "play" })).toBeTruthy();
});

test("goes to the next slide at the end of a video, and offers a replay after the last", async () => {
  render(<VideoCarousel />);
  await waitFor(() => expect(played).toEqual([1]), { timeout: 3000 });

  for (const video of document.querySelectorAll("video")) fireEvent.ended(video);
  expect(played).toEqual([1, 2, 3, 4]);

  fireEvent.click(screen.getByRole("button", { name: "replay" }));
  expect(played).toEqual([1, 2, 3, 4, 1]);
});

test("skips a video that does not load", async () => {
  answer = (slide) => (slide === 1 ? refuse("NotSupportedError") : Promise.resolve());
  render(<VideoCarousel />);
  await waitFor(() => expect(played).toEqual([1, 2]), { timeout: 3000 });
});

test("the button says play when the browser refuses to play", async () => {
  answer = () => refuse("NotAllowedError");
  render(<VideoCarousel />);
  await waitFor(() => expect(played).toEqual([1]), { timeout: 3000 });
  expect(await screen.findByRole("button", { name: "play" })).toBeTruthy();
});
