import { describe, it, expect, vi, afterAll } from "vitest";
import { mount } from "@vue/test-utils";
import PageOne from "./PageOne.vue";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import router from "../router";

describe("PageOne", () => {
  afterAll(vi.restoreAllMocks);

  it("renders page content", () => {
    const wrapper = mount(PageOne);
    expect(wrapper.text()).toContain("Page One");
    expect(wrapper.text()).toContain("This is the first page for testing code coverage");
  });

  it("handles button click event", async () => {
    vi.spyOn(console, "log").mockImplementation(() => {});

    const wrapper = mount(PageOne);
    const button = wrapper.find("button");

    await button.trigger("click");

    expect(wrapper.text()).toContain("Button One was clicked!");
    expect(console.log).toHaveBeenCalledWith("Page One received:", "Button One was clicked!");
  });
});
