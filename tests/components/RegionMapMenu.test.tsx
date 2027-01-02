import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import RegionMapMenu from "@/components/panels/RegionMapMenu";
import { PROFILES } from "@/lib/profiles";
import { relatedMapLinks } from "@/lib/profiles/links";

describe("RegionMapMenu", () => {
  it("renders a plain brand span when fewer than two regional maps exist", () => {
    render(<RegionMapMenu links={[]} title="전북교육지도" />);
    expect(screen.getByText("전북교육지도")).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("opens the switcher menu with provincial and city links and closes on Escape", async () => {
    const user = userEvent.setup();
    const links = relatedMapLinks(PROFILES.chungnam);
    render(<RegionMapMenu links={links} title="충남교육지도" />);

    const trigger = screen.getByRole("button", { name: /충남교육지도/ });
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");

    const menu = screen.getByRole("menu", { name: "지역 교육지도 선택" });
    expect(menu).toBeInTheDocument();

    const items = screen.getAllByRole("menuitem");
    expect(items).toHaveLength(16);

    const current = screen.getByRole("menuitem", { name: /충남교육지도/ });
    expect(current).toHaveAttribute("aria-current", "page");
    expect(current).toHaveFocus();

    expect(screen.getByRole("menuitem", { name: /천안교육지도/ })).toHaveAttribute(
      "href",
      "https://cheonan-edu-map.vercel.app",
    );
    expect(screen.getByRole("menuitem", { name: /공주교육지도/ })).toHaveAttribute(
      "href",
      "https://gongju-edu-map.vercel.app",
    );
    expect(screen.getByRole("menuitem", { name: /아산교육지도/ })).toHaveAttribute(
      "href",
      "https://asan-edu-map.vercel.app",
    );
    expect(screen.getByRole("menuitem", { name: /당진교육지도/ })).toHaveAttribute(
      "href",
      "https://dangjin-edu-map.vercel.app",
    );
    expect(screen.getByRole("menuitem", { name: /태안교육지도/ })).toHaveAttribute(
      "href",
      "https://taean-edu-map.vercel.app",
    );

    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("menuitem", { name: /천안교육지도/ })).toHaveFocus();

    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("menuitem", { name: /공주교육지도/ })).toHaveFocus();

    await user.keyboard("{End}");
    expect(screen.getByRole("menuitem", { name: /태안교육지도/ })).toHaveFocus();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("closes on Tab and outside click without stealing focus back to the trigger", async () => {
    const user = userEvent.setup();
    const links = relatedMapLinks(PROFILES.chungnam);
    render(
      <div>
        <RegionMapMenu links={links} title="충남교육지도" />
        <button type="button">외부 버튼</button>
      </div>,
    );

    const trigger = screen.getByRole("button", { name: /충남교육지도/ });
    const outside = screen.getByRole("button", { name: "외부 버튼" });

    await user.click(trigger);
    expect(screen.getByRole("menu")).toBeInTheDocument();
    await user.keyboard("{Tab}");
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();

    await user.click(trigger);
    expect(screen.getByRole("menu")).toBeInTheDocument();
    await user.click(outside);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(outside).toHaveFocus();
  });
});
