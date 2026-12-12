import { WidgetType, type EditorView } from "@codemirror/view";
import { setIcon } from "obsidian";
import { calloutIcon } from "./callouts";

export class CheckboxWidget extends WidgetType {
  constructor(
    private readonly checked: boolean,
    private readonly box: number,
  ) {
    super();
  }

  eq(other: CheckboxWidget): boolean {
    return other.checked === this.checked && other.box === this.box;
  }

  toDOM(view: EditorView): HTMLElement {
    const wrap = createEl("label");
    wrap.className = "task-list-label nz-checkbox";
    const input = createEl("input");
    input.type = "checkbox";
    input.className = "task-list-item-checkbox";
    input.dataset.task = this.checked ? "x" : " ";
    input.checked = this.checked;
    if (this.checked) input.setAttribute("checked", "");
    input.tabIndex = -1;
    input.addEventListener("mousedown", (event) => event.preventDefault());
    input.addEventListener("click", (event) => {
      event.preventDefault();
      view.dispatch({
        changes: { from: this.box, to: this.box + 1, insert: this.checked ? " " : "x" },
        userEvent: "input.toggle",
      });
    });
    wrap.append(input);
    return wrap;
  }

  ignoreEvent(): boolean {
    return true;
  }
}

export class CalloutLabelWidget extends WidgetType {
  constructor(
    private readonly calloutType: string,
    private readonly showName: boolean,
    private readonly at: number,
  ) {
    super();
  }

  eq(other: CalloutLabelWidget): boolean {
    return other.calloutType === this.calloutType && other.showName === this.showName && other.at === this.at;
  }

  toDOM(view: EditorView): HTMLElement {
    const label = createSpan();
    label.className = "nz-callout-label";
    label.setAttribute("aria-label", "Show the callout markdown");
    const icon = label.createSpan({ cls: "nz-callout-icon" });
    setIcon(icon, calloutIcon(this.calloutType));
    if (this.showName) {
      label.createSpan({ cls: "nz-callout-name", text: this.calloutType.charAt(0).toUpperCase() + this.calloutType.slice(1) });
    }
    label.addEventListener("mousedown", (event) => {
      event.preventDefault();
      event.stopPropagation();
    });
    label.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      view.dispatch({ selection: { anchor: this.at }, userEvent: "select" });
      view.focus();
    });
    return label;
  }

  ignoreEvent(): boolean {
    return true;
  }
}

export class CodeLabelWidget extends WidgetType {
  constructor(
    private readonly language: string,
    private readonly at: number,
  ) {
    super();
  }

  eq(other: CodeLabelWidget): boolean {
    return other.language === this.language && other.at === this.at;
  }

  toDOM(view: EditorView): HTMLElement {
    const label = createSpan();
    label.className = "nz-code-label";
    label.textContent = this.language || "code";
    label.setAttribute("aria-label", "Show the code fence");
    label.addEventListener("mousedown", (event) => {
      event.preventDefault();
      event.stopPropagation();
    });
    label.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      view.dispatch({ selection: { anchor: this.at }, userEvent: "select" });
      view.focus();
    });
    return label;
  }

  ignoreEvent(): boolean {
    return true;
  }
}
