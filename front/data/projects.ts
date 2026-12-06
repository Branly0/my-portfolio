export type Project = {
  title: string;
  /** Shown on the card: 1–2 sentences, about 25 words max. */
  description: string;
  /** Shown on the card as chips: 3–5 main technologies. */
  tags: string[];
  /** e.g. "/images/my-project.png" (file in public/images). Leave out to show a placeholder. */
  image?: string;
  /**
   * "screenshot" (default) fills the card.
   * "logo" shows a square logo centred on a background.
   * "chart" shows the whole image on white (for graphs/figures) and opens it full size on click.
   */
  imageType?: "screenshot" | "logo" | "chart";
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
  {
    title: "Nova — Local AI Assistant",
    description:
      "A Python AI assistant that runs language models fully offline on modest hardware, takes voice commands, and scores its own confidence to catch made-up answers.",
    tags: ["Python", "llama.cpp", "Faster-Whisper", "Hugging Face", "NumPy"],
    image: "/images/nova-calibration.png",
    imageType: "chart",
    repo: "https://github.com/Branly0/Nova",
    details:
      "A Python AI assistant that runs language models entirely on your own computer, even on modest hardware with no powerful GPU. " +
      "It answers questions in a streamed chat, takes voice commands through offline speech recognition (Faster-Whisper), and handles quick tasks (time, date, system status, opening apps) instantly without calling the model. " +
      "Nova also scores how confident the model is in each answer (average token probability) to help spot made-up responses. In a test of 80 questions on Qwen3-8B (Q4_K_M), a confidence cut-off of 0.88 flagged 68% of wrong or invented answers while flagging only 3% of correct ones; a stricter cut of 0.95 caught 84% but flagged 31% of correct answers. " +
      "Works offline once installed, on Linux and Windows. It is a desktop command-line app, so there is no live demo; the installation guide is in the GitHub repo. " +
      "Technologies: Python, llama-cpp-python (GGUF models), Faster-Whisper, sounddevice, NumPy, psutil, Hugging Face Hub, Matplotlib.",
  },
];
