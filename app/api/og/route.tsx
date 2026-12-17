import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import { join } from "node:path"

export const runtime = "nodejs"

const W = 1200
const H = 630
const LEFT_W = 660
// Same paper, ink and stone as the site (app/globals.css).
const PAPER = "#F4F2EE"
const INK = "#141413"
const STONE = "#5F5E59"
const DEFAULT_IMAGE = "/images/trainer/moment-keynote.jpg"

/** Only image files inside /public. The `image` param used to be joined
 *  straight onto public/ (so "../.env.local" read files outside it) and
 *  any http(s) URL was fetched server-side; every real caller passes a
 *  /public path, so both are now refused and fall back to the default. */
function safePublicImage(raw: string | null): string {
  // Only /images is bundled with this function (next.config.js), so any
  // other folder would fail to read.
  if (!raw || !raw.startsWith("/images/") || raw.includes("..") || raw.includes("\\")) return DEFAULT_IMAGE
  if (!/\.(png|jpe?g|webp|gif)$/i.test(raw)) return DEFAULT_IMAGE
  const publicDir = join(process.cwd(), "public")
  const resolved = join(publicDir, raw)
  return resolved.startsWith(publicDir) ? raw : DEFAULT_IMAGE
}

let fontsCache: { display: Buffer; body: Buffer } | null = null

async function loadFonts() {
  if (fontsCache) return fontsCache
  const dir = join(process.cwd(), "scripts", "fonts")
  const [display, body] = await Promise.all([
    readFile(join(dir, "alexandria-latin-600-normal.woff")),
    readFile(join(dir, "ibm-plex-sans-latin-400-normal.woff")),
  ])
  fontsCache = { display, body }
  return fontsCache
}

const MIME_BY_EXT: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
}

// Several project images in /public carry a ".png" extension but are
// actually JPEG-encoded (e.g. dhia-trainer-hero.png, digimytch/landing.png,
// crit/home.png), likely from an export tool that didn't re-encode on
// rename. A data URI that declares the wrong MIME type for its bytes
// fails to decode in Satori/resvg (silently: no thrown error, blank
// image), so the real format is sniffed from the file's magic bytes
// instead of trusted from the extension, and the extension is only a
// fallback for a format this doesn't recognize (e.g. SVG, which has no
// fixed byte signature).
function detectMimeFromBytes(bytes: Buffer, publicPath: string): string {
  if (bytes.length >= 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) {
    return "image/png"
  }
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "image/jpeg"
  }
  if (
    bytes.length >= 12 &&
    bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 &&
    bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50
  ) {
    return "image/webp"
  }
  if (bytes.length >= 6 && bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46) {
    return "image/gif"
  }
  const ext = publicPath.slice(publicPath.lastIndexOf(".")).toLowerCase()
  return MIME_BY_EXT[ext] ?? "image/png"
}

async function loadLocalImageAsDataUri(publicPath: string) {
  const bytes = await readFile(join(process.cwd(), "public", publicPath))
  const mime = detectMimeFromBytes(bytes, publicPath)
  return `data:${mime};base64,${bytes.toString("base64")}`
}

/**
 * Link-preview card: text on paper at the left, one picture at the right.
 * Params: kicker, title, subhead, image (a /images path), small ("1" for the
 * one long case-study title), top ("1" crops from the top), pos (left|right).
 */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const kicker = searchParams.get("kicker") ?? ""
  // Capped so a hand-crafted URL can't push unbounded text through Satori.
  const title = (searchParams.get("title") ?? "Mohamed Dhia Arfa").slice(0, 110)
  const subhead = (searchParams.get("subhead") ?? "").slice(0, 160)
  const image = safePublicImage(searchParams.get("image"))
  const small = searchParams.get("small") === "1"
  const top = searchParams.get("top") === "1"
  // Horizontal anchor for wide photos (e.g. the hero portrait, whose
  // subject sits on the right of a 1.9:1 frame).
  const pos = searchParams.get("pos")
  // Long titles (article cards) step down so they stay within ~3 lines.
  const titleSize = small || title.length > 60 ? 42 : title.length > 38 ? 50 : 62
  const objectPosition = top ? "top" : pos === "right" ? "right" : pos === "left" ? "left" : "center"

  const { display, body } = await loadFonts()
  // Local /public-relative images are read straight off disk and inlined
  // as a data URI instead of fetched over HTTP from this same deployment.
  // An internal self-fetch was tried first and silently broke in
  // production: Vercel's deployment protection intercepted the
  // unauthenticated server-side request and returned an HTML challenge
  // page instead of the image, which Satori then failed to decode
  // ("Unsupported image type: unknown"). Reading the file directly avoids
  // that network hop entirely, same approach already used for fonts
  // below, and works regardless of DNS/domain/protection state. A
  // genuinely external image (an http(s) URL) still goes through Satori's
  // normal remote-image fetch.
  const imageUrl = await loadLocalImageAsDataUri(image)

  const pad = 56
  return new ImageResponse(
    (
      <div style={{ width: W, height: H, display: "flex", background: PAPER, color: INK, fontFamily: "Plex" }}>
        <div style={{ width: LEFT_W, height: H, display: "flex", flexDirection: "column", padding: pad }}>
          <div style={{ fontFamily: "Alexandria", fontSize: 26, letterSpacing: -0.5, display: "flex" }}>Dhia Arfa</div>
          <div style={{ marginTop: "auto", fontFamily: "Alexandria", fontSize: titleSize, lineHeight: 1.1, letterSpacing: -1.4, display: "flex", maxWidth: LEFT_W - pad * 2 }}>
            {title}
          </div>
          {subhead ? (
            <div style={{ marginTop: 22, fontSize: 26, color: STONE, lineHeight: 1.42, display: "flex", maxWidth: LEFT_W - pad * 2, maxHeight: 26 * 1.42 * 3, overflow: "hidden" }}>
              {subhead}
            </div>
          ) : null}
          <div style={{ marginTop: 34, fontSize: 22, color: STONE, display: "flex", justifyContent: "space-between", width: LEFT_W - pad * 2 }}>
            <span>{kicker}</span>
            <span>dhia-portfolio.com</span>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={imageUrl} alt="" width={W - LEFT_W} height={H} style={{ display: "flex", objectFit: "cover", objectPosition }} />
      </div>
    ),
    {
      width: W,
      height: H,
      fonts: [
        { name: "Alexandria", data: display, style: "normal", weight: 600 },
        { name: "Plex", data: body, style: "normal", weight: 400 },
      ],
    }
  )
}
