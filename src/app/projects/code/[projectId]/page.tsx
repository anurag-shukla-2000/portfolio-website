"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

type NotebookCell = {
  cell_type?: string;
  source?: string[] | string;
};

type Notebook = {
  cells?: NotebookCell[];
};

const ipynbMap: Record<string, string> = {
  "stock-predictor": "/projects/hospital_readmission.ipynb",
};

export default function CodeViewerPage() {
  const params = useParams();
  const projectId = (params?.projectId ?? "") as string;
  const ipynbPath = ipynbMap[projectId];

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [code, setCode] = useState<string>("");

  useEffect(() => {
    setLoading(true);
    setError(null);
    setCode("");

    if (!ipynbPath) {
      setError("No code available for this project.");
      setLoading(false);
      return;
    }

    fetch(ipynbPath)
      .then(async (res) => {
        if (!res.ok) throw new Error(`Failed to load notebook (status ${res.status})`);
        const nb: Notebook = await res.json();
        const codeCells = (nb?.cells ?? []).filter((c) => c.cell_type === "code");

        const joined = codeCells
          .map((c, idx) => {
            const src = c.source ?? [];
            const srcText = Array.isArray(src) ? src.join("") : String(src);
            return `# --- cell ${idx + 1} ---\n${srcText.trim()}`;
          })
          .join("\n\n");

        setCode(joined || "# (no code cells found)");
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(String(err?.message ?? err));
        setLoading(false);
      });
  }, [ipynbPath]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      alert("Code copied to clipboard");
    } catch (e) {
      alert("Copy failed: " + String(e));
    }
  };

  const handleDownloadPy = () => {
    const blob = new Blob([code], { type: "text/x-python;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${projectId}.py`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-screen bg-gray-900 pt-24 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <header className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <h1 className="text-2xl font-bold text-white">{projectId.replace("stock-predictor", "Hospital Readmission")} — Project Code</h1>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={handleCopy}
              disabled={loading || !code}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-60"
            >
              Copy Code
            </button>
            <button
              onClick={handleDownloadPy}
              disabled={loading || !code}
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-60"
            >
              Download .py
            </button>
            {ipynbPath && (
              <a
                href={ipynbPath}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-black"
              >
                Open .ipynb
              </a>
            )}
          </div>
        </header>

        <div className="rounded-lg border border-gray-700 bg-gray-900 shadow-sm overflow-hidden">
          {loading ? (
            <div className="p-8 text-center text-gray-400">Loading notebook...</div>
          ) : error ? (
            <div className="p-8 text-center text-red-500">Error: {error}</div>
          ) : (
            <SyntaxHighlighter
              language="python"
              style={oneDark}
              className="p-6 overflow-x-auto text-sm rounded-md"
              wrapLines
              showLineNumbers
            >
              {code}
            </SyntaxHighlighter>
          )}
        </div>
      </div>
    </main>
  );
}
