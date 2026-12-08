import type { Metadata } from "next";
import LegalPage from "@/components/sections/LegalPage";
import BenchmarkTable from "@/components/sections/BenchmarkTable";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "PNG to WebP on Mac: measured results | OptimosApp",
  description:
    "Convert PNG screenshots to WebP on your Mac. Measured file sizes at WebP quality 80 and lossless. Nothing is uploaded.",
  alternates: { canonical: "/png-to-webp" },
};

export default function PngToWebpPage() {
  return (
    <LegalPage
      title="Convert PNG to WebP on Mac"
      intro={`${SITE.name} converts PNG files to WebP on your Mac, and nothing is uploaded. On four screenshots, WebP at quality 80 was 84% to 90% smaller than the PNG. Lossless WebP was smaller for two of the four and larger for the other two.`}
    >
      <section>
        <h2>Results</h2>
        <BenchmarkTable
          caption="PNG and WebP file sizes (KB = 1,000 bytes)"
          headers={["Screenshot", "PNG", "WebP quality 80", "WebP lossless"]}
          rows={[
            ["capture-overlay", "100.3 KB", "10.1 KB (90.0% smaller)", "25.9 KB (74.2% smaller)"],
            ["menu-bar", "149.5 KB", "17.6 KB (88.2% smaller)", "157.9 KB (5.6% larger)"],
            ["optimize-images", "126.8 KB", "20.7 KB (83.7% smaller)", "58.4 KB (54.0% smaller)"],
            ["social-preview", "122.0 KB", "16.6 KB (86.4% smaller)", "138.1 KB (13.2% larger)"],
          ]}
        />
      </section>

      <section>
        <h2>Lossy or lossless</h2>
        <p>
          Quality 80 gave the smaller file for all four screenshots. Lossless WebP keeps every pixel, so use it only
          when exact pixels matter. For screenshots, lossy WebP at quality 80 is the smaller choice in this test.
        </p>
        <p>
          We did not compare image quality by eye. After converting, check the text edges in your own screenshots.
        </p>
      </section>

      <section>
        <h2>How to convert</h2>
        <ol className="flex list-decimal flex-col gap-2 pl-5">
          <li>Drop the PNG files on the OptimosApp window, or drop a whole folder.</li>
          <li>Choose WebP as the format.</li>
          <li>The converted files get a new name, and the PNG originals stay.</li>
        </ol>
      </section>

      <section>
        <h2>How we measured</h2>
        <p>
          OptimosApp version 0.3.1, using the <code>optimos</code> command-line tool built from this project&apos;s
          source, with <code>--quality 80</code> for lossy WebP and <code>--lossless</code> for lossless WebP. The four
          screenshots are from the project&apos;s documentation. The test ran on an Apple silicon Mac running macOS 27.2
          on 8 December 2026.
        </p>
      </section>
    </LegalPage>
  );
}
