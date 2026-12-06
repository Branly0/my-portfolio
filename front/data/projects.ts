export type Project = {
  title: string;
  /** Shown on the card: 1–2 sentences, about 25 words max. */
  description: string;
  /** Shown on the card as chips: 3–5 main technologies. */
  tags: string[];
  /** e.g. "/images/my-project.png" (file in public/images). Leave out to show a placeholder. */
  image?: string;
  /** "screenshot" (default) fills the card; "logo" shows a square logo centred on a background. */
  imageType?: "screenshot" | "logo";
  live?: string;
  /** Text for the live link. Defaults to "Live demo". */
  liveLabel?: string;
  repo?: string;
  /** Longer write-up, not shown on the card. Used by Nova to answer questions about the project. */
  details?: string;
};

export const projects: Project[] = [
  {
    title: "FastAPI Async Guard",
    description:
      "A VS Code extension that catches blocking calls hidden in async FastAPI endpoints as you type, traces them across files, and fixes them in one click.",
    tags: ["Python", "TypeScript", "LSP", "FastAPI", "VS Code"],
    image: "/images/fastapi-async-guard.png",
    imageType: "logo",
    live: "https://marketplace.visualstudio.com/items?itemName=branly0.fastapi-async-guard",
    liveLabel: "VS Code Marketplace",
    repo: "https://github.com/Branly0/fasg",
    details:
      "A VS Code extension that catches async/sync mistakes in FastAPI code as you type: the hidden bugs where one blocking call inside an `async def` endpoint freezes the whole server. It flags each problem in the editor, explains why it slows the API down, and offers one-click fixes such as switching to `await asyncio.sleep`, adding a missing `await`, moving the call to a threadpool, or converting the endpoint between `def` and `async def`. " +
      "It follows calls across files, so it finds a blocking call buried three helpers deep and shows the whole chain (endpoint → helper → requests.get) with clickable links. " +
      "Under the hood, a TypeScript client talks to a Python language server (LSP, built with pygls) that analyses the code's syntax tree (Python AST), so the analysis runs in the same language it checks. " +
      "Six rules, configurable severities, 140 automated tests (pytest and Mocha), bundled with esbuild, CI on Linux and Windows with GitHub Actions, and published on the VS Code Marketplace. " +
      "Technologies: Python, TypeScript, Language Server Protocol (pygls), Python AST, VS Code Extension API, FastAPI, asyncio, pytest, Mocha, esbuild, GitHub Actions.",
  },
];
