import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import type { DynamicComponentWithBuiltUrls } from "@/types/blocks";

import { DynamicComponentRenderer } from "./DynamicComponentRenderer";

const section = (key: string, block: object): DynamicComponentWithBuiltUrls =>
  ({
    _key: key,
    _type: "dynamicComponent",
    component: [block],
  }) as DynamicComponentWithBuiltUrls;

const cta = (key: string, label: string) =>
  section(key, { _key: key, _type: "ctaButton", label, url: "/somewhere" });

describe("DynamicComponentRenderer", () => {
  it("skips unknown block types without leaving an empty section", () => {
    const html = renderToStaticMarkup(
      <DynamicComponentRenderer
        components={[
          cta("first", "First"),
          section("mystery", { _key: "mystery", _type: "notARealBlock" }),
          // Names that exist on Object.prototype must not resolve either.
          section("ctor", { _key: "ctor", _type: "constructor" }),
          section("proto", { _key: "proto", _type: "toString" }),
          cta("last", "Last"),
        ]}
      />,
    );
    expect(html).toContain("First");
    expect(html).toContain("Last");
    // Only the known blocks after the first get a reveal wrapper.
    expect(html.match(/class="scroll-reveal"/g)).toHaveLength(1);
  });

  it("renders the redesign blocks", () => {
    const html = renderToStaticMarkup(
      <DynamicComponentRenderer
        components={[
          cta("first", "First"),
          section("strengths", {
            _key: "strengths",
            _type: "strengthsSection",
            heading: "What I bring",
            items: [
              {
                _key: "s1",
                icon: "users",
                title: "Technical leadership",
                description: "Leads the team.",
              },
            ],
          }),
          section("experience", {
            _key: "experience",
            _type: "experienceList",
            variant: "detailed",
            items: [
              {
                _key: "e1",
                company: "The RAC",
                period: "Jun 2023 to present",
                roles: ["Senior Software Engineer"],
                highlights: [
                  { _key: "h1", label: "Delivery", text: "Shipped." },
                ],
                tech: "TypeScript",
              },
            ],
          }),
          section("skills", {
            _key: "skills",
            _type: "skillGroups",
            groups: [
              {
                _key: "g1",
                label: "AI tooling",
                items: ["Claude Code", "MCP"],
              },
            ],
          }),
          section("steps", {
            _key: "steps",
            _type: "numberedSteps",
            items: [
              { _key: "t1", title: "Relays", description: "Hold the feed." },
            ],
          }),
        ]}
      />,
    );
    expect(html).toContain("Technical leadership");
    expect(html).toContain("The RAC");
    expect(html).toContain("<strong");
    expect(html).toContain("Claude Code, MCP");
    expect(html).toContain("01");
  });

  it("renders every project in the showcase, with the first in the spotlight", () => {
    const html = renderToStaticMarkup(
      <DynamicComponentRenderer
        components={[
          cta("first", "First"),
          section("showcase", {
            _key: "showcase",
            _type: "projectShowcase",
            heading: "Things I build",
            defaultSeconds: 8,
            projects: [
              {
                _key: "p1",
                title: "Speed Trace",
                videoUrl: "https://cdn.example/a.webm",
              },
              { _key: "p2", title: "Tennis Scorer" },
            ],
          }),
        ]}
      />,
    );
    expect(html).toContain("Speed Trace");
    expect(html).toContain("Tennis Scorer");
    expect(html).toContain("<video");
    expect(html).toContain("2 of 2");
    expect(html).toContain("Pause rotation");
  });

  it("renders photo cards", () => {
    const html = renderToStaticMarkup(
      <DynamicComponentRenderer
        components={[
          cta("first", "First"),
          section("life", {
            _key: "life",
            _type: "photoCards",
            heading: "Away from the keyboard",
            items: [
              { _key: "c1", title: "Active lifestyle", description: "Tennis." },
            ],
          }),
        ]}
      />,
    );
    expect(html).toContain("Away from the keyboard");
    expect(html).toContain("Active lifestyle");
  });
});
