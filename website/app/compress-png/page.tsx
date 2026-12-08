import type { Metadata } from "next";
import LegalPage from "@/components/sections/LegalPage";
import BenchmarkTable from "@/components/sections/BenchmarkTable";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Compress PNG on Mac without losing quality | OptimosApp",
  description:
    "Compress PNG files on your Mac without changing a pixel. Measured savings on large PNG files. Nothing is uploaded.",
  alternates: { canonical: "/compress-png" },
};

export default function CompressPngPage() {
  return (
    <LegalPage
      title="Compress PNG on Mac"
      intro={`${SITE.name} compresses PNG files on your Mac without changing a pixel, and nothing is uploaded. On four large PNG files, lossless compression saved between 10.1% and 27.5%. Four screenshots that were already optimized came out the same size.`}
    >
      <section>
        <h2>Results on large PNG files</h2>
        <BenchmarkTable
          caption="PNG file sizes before and after lossless compression (MB = 1,000,000 bytes)"
          headers={["Image", "Before", "After", "Saved"]}
          rows={[
            ["Sonoma", "42.1 MB", "30.5 MB", "27.5%"],
            ["Mac Blue", "47.1 MB", "38.8 MB", "17.7%"],
            ["Radial Sky Blue", "53.3 MB", "46.6 MB", "12.6%"],
            ["iMac Blue", "57.7 MB", "51.9 MB", "10.1%"],
          ]}
        />
      </section>

      <section>
        <h2>Why the savings differ</h2>
        <p>
          These files came from macOS decoding HEIC wallpapers into PNG, and that step writes PNG without much
          compression, so there was more to remove. Files that another app already compressed will save less. Four
          screenshots from this website were already optimized, and OptimosApp left them unchanged.
        </p>
      </section>

      <section>
        <h2>How to compress</h2>
        <ol className="flex list-decimal flex-col gap-2 pl-5">
          <li>Drop the PNG files on the OptimosApp window, or drop a whole folder.</li>
          <li>Choose Lossless.</li>
          <li>
            A file is replaced only when the result is smaller. Undo restores the original until you close the window.
          </li>
        </ol>
      </section>

      <section>
        <h2>How we measured</h2>
        <p>
          OptimosApp version 0.3.1, using the <code>optimos optimize</code> command-line tool built from this
          project&apos;s source. Each file was processed with lossless compression, so the pixels are unchanged. The
          test ran on an Apple silicon Mac running macOS 27.2 on 8 December 2026.
        </p>
      </section>
    </LegalPage>
  );
}
