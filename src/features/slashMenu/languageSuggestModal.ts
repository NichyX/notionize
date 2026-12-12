import { FuzzySuggestModal, type App } from "obsidian";

const LANGUAGES = [
  "plain",
  "javascript",
  "typescript",
  "jsx",
  "tsx",
  "json",
  "html",
  "css",
  "scss",
  "vue",
  "svelte",
  "python",
  "java",
  "kotlin",
  "scala",
  "c",
  "cpp",
  "csharp",
  "go",
  "rust",
  "ruby",
  "php",
  "swift",
  "dart",
  "lua",
  "perl",
  "r",
  "haskell",
  "elixir",
  "sql",
  "graphql",
  "yaml",
  "toml",
  "ini",
  "xml",
  "bash",
  "shell",
  "powershell",
  "dockerfile",
  "makefile",
  "diff",
  "markdown",
  "latex",
  "mermaid",
];

export class LanguageSuggestModal extends FuzzySuggestModal<string> {
  constructor(
    app: App,
    private readonly onChoose: (language: string) => void,
  ) {
    super(app);
    this.setPlaceholder("Pick the code language, for example: javascript");
  }

  getItems(): string[] {
    return LANGUAGES;
  }

  getItemText(language: string): string {
    return language;
  }

  onChooseItem(language: string): void {
    this.onChoose(language);
  }
}
