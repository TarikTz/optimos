import type { Metadata } from "next";
import LegalPage from "@/components/sections/LegalPage";
import BenchmarkTable from "@/components/sections/BenchmarkTable";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "HEIC to JPEG on Mac: measured results | OptimosApp",
  description:
    "Convert HEIC photos to JPEG on your Mac with OptimosApp. Measured file sizes and conversion times. Nothing is uploaded.",
  alternates: { canonical: "/heic-to-jpeg" },
};

export default function HeicToJpegPage() {
  return (
    <LegalPage
      title="Convert HEIC to JPEG on Mac"
      intro={`${SITE.name} converts HEIC photos to JPEG on your Mac. The original HEIC file stays where it is, and nothing is uploaded. Below are the results from our test: file sizes and how long each conversion took.`}
    >
      <section>
        <h2>Results</h2>
        <p>
          We converted four large macOS wallpaper images, each 6016 × 6016 pixels, to JPEG at quality 85. Each
          conversion took between 0.8 and 1.3 seconds.
        </p>
        <BenchmarkTable
          caption="HEIC and JPEG file sizes (MB = 1,000,000 bytes)"
          headers={["Image", "HEIC", "JPEG", "Change"]}
          rows={[
            ["Sonoma", "20.4 MB", "3.6 MB", "82.4% smaller"],
            ["iMac Blue", "26.3 MB", "10.5 MB", "60.0% smaller"],
            ["Radial Sky Blue", "21.7 MB", "7.4 MB", "65.9% smaller"],
            ["Mac Blue", "9.3 MB", "5.5 MB", "41.0% smaller"],
          ]}
        />
      </section>

      <section>
        <h2>What the numbers mean</h2>
        <p>
          These images are much larger than a phone photo, and they have large flat areas that compress well. Phone
          photos are different. HEIC is usually smaller than JPEG at the same visual quality, so a converted photo
          from an iPhone is often larger than the original. Convert to JPEG when another app or site needs JPEG, not
          to save space.
        </p>
      </section>

      <section>
        <h2>How to convert</h2>
        <ol className="flex list-decimal flex-col gap-2 pl-5">
          <li>Drop the HEIC files on the OptimosApp window, or drop a whole folder.</li>
          <li>Choose JPEG as the format.</li>
          <li>The converted files get a new name, and the HEIC originals stay.</li>
        </ol>
      </section>

      <section>
        <h2>How we measured</h2>
        <p>
          OptimosApp version 0.3.1, using the <code>optimos</code> command-line tool built from this project&apos;s
          source. The command-line tool does not read HEIC directly, so macOS first decoded each file to a lossless PNG.
          OptimosApp&apos;s encoder then wrote the JPEG at quality 85. The test ran on an Apple silicon Mac running
          macOS 27.2 on 8 December 2026.
        </p>
      </section>
    </LegalPage>
  );
}
