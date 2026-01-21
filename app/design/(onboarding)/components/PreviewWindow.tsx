"use client";

import { useMemo, useState } from "react";
import type { TypographyRole } from "@/app/components/designTokens";

const DEFAULT_POST_URL = "https://example.com/designing-a-calm-ui";
const DEFAULT_POST_TITLE = "Designing a calm UI";
const DEFAULT_POST_SUBTITLE =
  "A lightweight preview that flexes across themes, spacing, and type.";
const DEFAULT_POST_BODY =
  "Design systems thrive on clarity and repetition. A good post preview highlights the core idea while staying visually lightweight. Focus on hierarchy: title, subtitle, and a gentle excerpt that shows rhythm and tone. Supporting metadata can live in subtle typography so the reader is pulled toward the headline. Keep the layout comfortable, avoid decorative distractions, and make sure the card remains flexible across device sizes.";

const typeStyle = (role: TypographyRole) =>
  ({
    fontSize: `var(--type-${role}-size)`,
    lineHeight: `var(--type-${role}-leading)`,
    fontWeight: `var(--type-${role}-weight)`,
  }) as const;

export default function PreviewWindow() {
  const [url, setUrl] = useState(DEFAULT_POST_URL);
  const [title, setTitle] = useState(DEFAULT_POST_TITLE);
  const [subtitle, setSubtitle] = useState(DEFAULT_POST_SUBTITLE);
  const [body, setBody] = useState(DEFAULT_POST_BODY);
  const [modalOpen, setModalOpen] = useState(false);

  const excerpt = useMemo(() => {
    const words = body.trim().split(/\s+/).slice(0, 100);
    return words.join(" ");
  }, [body]);

  const panelStyle = {
    borderRadius: "var(--radius-card)",
    padding: "var(--space-panel)",
    boxShadow: "var(--shadow-surface)",
    borderStyle: "solid",
    borderWidth: "var(--border-width-muted)",
    borderColor: "var(--border-muted)",
  } as const;

  const controlStyle = {
    borderRadius: "var(--radius-input)",
    padding: "calc(var(--space-control) * 0.9) var(--space-control)",
    borderStyle: "solid",
    borderWidth: "var(--border-width-input)",
    borderColor: "var(--border-input)",
    transition: `border-color var(--motion-duration-hover) var(--motion-ease-hover), box-shadow var(--motion-duration-hover) var(--motion-ease-hover)`,
  } as const;

  const buttonMotion = {
    transition: `transform var(--motion-duration-hover) var(--motion-ease-hover), box-shadow var(--motion-duration-hover) var(--motion-ease-hover), background-color var(--motion-duration-hover) var(--motion-ease-hover), color var(--motion-duration-hover) var(--motion-ease-hover), border-color var(--motion-duration-hover) var(--motion-ease-hover)`,
  } as const;

  const modalDuration = modalOpen
    ? "var(--motion-duration-in)"
    : "var(--motion-duration-out)";
  const modalEase = modalOpen ? "var(--motion-ease-in)" : "var(--motion-ease-out)";
  const modalTransition = {
    transition: `opacity ${modalDuration} ${modalEase}, transform ${modalDuration} ${modalEase}`,
  } as const;

  return (
    <div
      className="min-h-screen bg-app-bg text-text-one"
      style={{ padding: "var(--space-page)" }}
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
        <header className="flex flex-col gap-2">
          <p
            className="text-text-two"
            style={{ ...typeStyle("caption"), letterSpacing: "0.25em" }}
          >
            PREVIEW WINDOW
          </p>
          <h1 style={typeStyle("title")}>Live component preview</h1>
          <p className="text-text-two" style={typeStyle("body")}>
            Adjust tokens in the sidebar. This canvas updates immediately.
          </p>
        </header>

        <div
          className="grid grid-cols-1 gap-6 lg:grid-cols-2"
          style={{ gap: "var(--space-grid)" }}
        >
          <section className="flex flex-col" style={{ gap: "var(--space-grid)" }}>
            <div style={panelStyle} className="bg-card-bg">
              <div className="flex flex-col" style={{ gap: "var(--space-stack)" }}>
                <div className="flex flex-col" style={{ gap: "6px" }}>
                  <p
                    className="text-text-two"
                    style={{ ...typeStyle("caption"), letterSpacing: "0.3em" }}
                  >
                    TEXT POST
                  </p>
                  <h2 style={typeStyle("display")}>{title}</h2>
                  <p className="text-text-two" style={typeStyle("subtitle")}>
                    {subtitle}
                  </p>
                </div>
                <p className="text-text-two" style={typeStyle("body")}>
                  {excerpt}…
                </p>
                <div
                  className="flex flex-wrap items-center"
                  style={{ gap: "var(--space-inline)" }}
                >
                  <span
                    className="inline-flex items-center justify-center bg-ui-two/10 text-ui-two"
                    style={{
                      ...typeStyle("label"),
                      borderRadius: "var(--radius-chip)",
                      padding: "6px 12px",
                    }}
                  >
                    Draft
                  </span>
                  <a
                    href={url}
                    className="truncate text-text-two hover:text-text-one"
                    style={{ ...typeStyle("caption"), maxWidth: "24rem" }}
                  >
                    {url}
                  </a>
                </div>
              </div>
            </div>

            <div style={panelStyle} className="bg-card-bg">
              <div className="flex flex-col" style={{ gap: "var(--space-stack)" }}>
                <h3 style={typeStyle("title")}>Form controls</h3>
                <p className="text-text-two" style={typeStyle("body")}>
                  Borders, radius, and focus styles show up clearly here.
                </p>
                <div className="flex flex-col" style={{ gap: "var(--space-stack)" }}>
                  <input
                    className="w-full bg-transparent text-text-one outline-none focus-visible:shadow-[var(--shadow-focus)] focus-visible:border-[color:var(--border-focus)]"
                    style={controlStyle}
                    value={url}
                    onChange={(event) => setUrl(event.target.value)}
                    placeholder="https://example.com/post"
                    type="url"
                  />
                  <input
                    className="w-full bg-transparent text-text-one outline-none focus-visible:shadow-[var(--shadow-focus)] focus-visible:border-[color:var(--border-focus)]"
                    style={controlStyle}
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    placeholder="Title"
                    type="text"
                  />
                  <input
                    className="w-full bg-transparent text-text-one outline-none focus-visible:shadow-[var(--shadow-focus)] focus-visible:border-[color:var(--border-focus)]"
                    style={controlStyle}
                    value={subtitle}
                    onChange={(event) => setSubtitle(event.target.value)}
                    placeholder="Subtitle"
                    type="text"
                  />
                  <textarea
                    className="w-full resize-none bg-transparent text-text-one outline-none focus-visible:shadow-[var(--shadow-focus)] focus-visible:border-[color:var(--border-focus)]"
                    style={{ ...controlStyle, minHeight: "140px" }}
                    value={body}
                    onChange={(event) => setBody(event.target.value)}
                    placeholder="Body"
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="flex flex-col" style={{ gap: "var(--space-grid)" }}>
            <div style={panelStyle} className="bg-card-bg">
              <div className="flex flex-col" style={{ gap: "var(--space-stack)" }}>
                <h3 style={typeStyle("title")}>Actions & states</h3>
                <p className="text-text-two" style={typeStyle("body")}>
                  Buttons use motion tokens for hover/press transitions.
                </p>
                <div className="flex flex-wrap" style={{ gap: "var(--space-inline)" }}>
                  <button
                    type="button"
                    className="inline-flex items-center justify-center hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus)]"
                    style={{
                      ...buttonMotion,
                      ...typeStyle("label"),
                      borderRadius: "var(--radius-button)",
                      padding:
                        "calc(var(--space-control) * 0.9) calc(var(--space-control) * 1.35)",
                      backgroundColor: "var(--ui-one)",
                      color: "var(--app-bg)",
                      boxShadow: "var(--shadow-surface)",
                    }}
                    onClick={() => setModalOpen(true)}
                  >
                    Open modal
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center justify-center hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus)]"
                    style={{
                      ...buttonMotion,
                      ...typeStyle("label"),
                      borderRadius: "var(--radius-button)",
                      padding:
                        "calc(var(--space-control) * 0.9) calc(var(--space-control) * 1.35)",
                      backgroundColor: "var(--ui-two)",
                      color: "var(--app-bg)",
                      boxShadow: "var(--shadow-surface)",
                    }}
                  >
                    Secondary
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center justify-center hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus)]"
                    style={{
                      ...buttonMotion,
                      ...typeStyle("label"),
                      borderRadius: "var(--radius-button)",
                      padding:
                        "calc(var(--space-control) * 0.9) calc(var(--space-control) * 1.35)",
                      backgroundColor: "transparent",
                      color: "var(--text-one)",
                      borderStyle: "solid",
                      borderWidth: "var(--border-width-default)",
                      borderColor: "var(--border-default)",
                    }}
                  >
                    Outline
                  </button>
                </div>
              </div>
            </div>

            <div style={panelStyle} className="bg-card-bg">
              <div className="flex flex-col" style={{ gap: "var(--space-stack)" }}>
                <h3 style={typeStyle("title")}>Typography</h3>
                <p className="text-text-two" style={typeStyle("subtitle")}>
                  Subtitle role
                </p>
                <p className="text-text-two" style={typeStyle("body")}>
                  Body role: a longer paragraph should feel calm and readable.
                </p>
                <p className="text-text-two" style={typeStyle("caption")}>
                  Caption role: metadata, timestamps, helper text.
                </p>
                <pre
                  className="overflow-x-auto"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "var(--type-code-size)",
                    lineHeight: "var(--type-code-leading)",
                    fontWeight: "var(--type-code-weight)",
                    borderRadius: "var(--radius-card)",
                    padding: "calc(var(--space-panel) * 0.75)",
                    borderStyle: "solid",
                    borderWidth: "var(--border-width-muted)",
                    borderColor: "var(--border-muted)",
                    boxShadow: "var(--shadow-inset)",
                  }}
                >
                  <code>{`const tokens = {\n  colors: 6,\n  steps: 7,\n};`}</code>
                </pre>
              </div>
            </div>
          </section>
        </div>
      </div>

      <div
        className={
          "fixed inset-0 z-40 flex items-center justify-center px-6" +
          (modalOpen ? " pointer-events-auto" : " pointer-events-none")
        }
        style={{
          opacity: modalOpen ? 1 : 0,
          ...modalTransition,
        }}
        aria-hidden={!modalOpen}
      >
        <button
          type="button"
          className="absolute inset-0 bg-black/50"
          onClick={() => setModalOpen(false)}
          aria-label="Close modal"
        />
        <div
          className="relative w-full max-w-lg bg-card-bg"
          style={{
            borderRadius: "var(--radius-modal)",
            padding: "var(--space-panel)",
            boxShadow: "var(--shadow-modal)",
            borderStyle: "solid",
            borderWidth: "var(--border-width-default)",
            borderColor: "var(--border-default)",
            transform: modalOpen ? "translateY(0) scale(1)" : "translateY(12px) scale(0.98)",
            ...modalTransition,
          }}
        >
          <div className="flex flex-col" style={{ gap: "var(--space-stack)" }}>
            <div className="flex items-start justify-between" style={{ gap: "var(--space-inline)" }}>
              <div>
                <p className="text-text-two" style={typeStyle("caption")}>
                  Modal
                </p>
                <h4 style={typeStyle("title")}>Motion + radius + shadows</h4>
              </div>
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center bg-transparent text-text-two hover:text-text-one"
                style={{
                  ...buttonMotion,
                  borderRadius: "var(--radius-button)",
                  borderStyle: "solid",
                  borderWidth: "var(--border-width-muted)",
                  borderColor: "var(--border-muted)",
                }}
                onClick={() => setModalOpen(false)}
                aria-label="Close"
              >
                <span aria-hidden="true" style={typeStyle("title")}>
                  ×
                </span>
              </button>
            </div>

            <p className="text-text-two" style={typeStyle("body")}>
              This modal uses tokenized borders, shadows, corner radius, and
              motion timings.
            </p>

            <div className="flex items-center justify-end" style={{ gap: "var(--space-inline)" }}>
              <button
                type="button"
                className="inline-flex items-center justify-center hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus)]"
                style={{
                  ...buttonMotion,
                  ...typeStyle("label"),
                  borderRadius: "var(--radius-button)",
                  padding:
                    "calc(var(--space-control) * 0.9) calc(var(--space-control) * 1.35)",
                  backgroundColor: "transparent",
                  color: "var(--text-one)",
                  borderStyle: "solid",
                  borderWidth: "var(--border-width-default)",
                  borderColor: "var(--border-default)",
                }}
                onClick={() => setModalOpen(false)}
              >
                Close
              </button>
              <button
                type="button"
                className="inline-flex items-center justify-center hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus)]"
                style={{
                  ...buttonMotion,
                  ...typeStyle("label"),
                  borderRadius: "var(--radius-button)",
                  padding:
                    "calc(var(--space-control) * 0.9) calc(var(--space-control) * 1.35)",
                  backgroundColor: "var(--ui-one)",
                  color: "var(--app-bg)",
                  boxShadow: "var(--shadow-surface)",
                }}
                onClick={() => setModalOpen(false)}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
