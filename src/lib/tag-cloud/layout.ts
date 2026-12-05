/**
 * Tag cloud layout — pure functions for placing tag labels without overlap.
 *
 * The original implementation placed tags on concentric rings using equal
 * angular steps. That breaks as soon as label widths differ a lot: a long
 * label such as "this world is both cruel and gentle" (≈219px) needs far more
 * room than "r" (≈14px), so equal-angle placement makes them collide.
 *
 * Instead we pack the labels on an outward-growing spiral and skip any
 * candidate slot that would overlap an already-placed label.
 *
 * The same algorithm runs twice:
 * - at build time, with estimated text widths (no DOM available yet), to emit
 *   a sensible server-rendered layout;
 * - on the client, with measured widths, to correct the layout for the actual
 *   font and container size.
 *
 * Placements report the label's centre point, matching how the labels are
 * rendered (`left`/`top` plus `translate(-50%, -50%)`).
 *
 * Pure module: no DOM access, no side effects.
 */

/** Character width factor for the sans-serif UI font, as a fraction of font size. */
const CHAR_WIDTH_FACTOR = 0.55;

/** Width factor for the small count badge, relative to the label font size. */
const COUNT_WIDTH_FACTOR = 0.58;

/** The badge is rendered at 0.72em of the label size. */
const COUNT_SCALE = 0.72;

/** Extra pixels reserved for the flex gap between label and badge. */
const GAP_PADDING = 4;

/** Minimum breathing room between two labels, in pixels. */
const LABEL_PADDING = 4;

/** Distance between successive spiral rings, in pixels. */
const RING_STEP = 6;

/**
 * Fraction of the container's half-height that the outermost ring reaches.
 *
 * Keeps the cloud clear of the container edges while still filling the space.
 */
const FILL_RATIO = 0.75;

/** Target arc length between candidate slots on a ring, in pixels. */
const ARC_TARGET = 40;

/** Maximum number of rings to probe before giving up on a label. */
const MAX_RINGS = 400;

export interface TagLabel {
  /** Tag text, e.g. "stm32". */
  tag: string;
  /** Number of posts carrying this tag. */
  count: number;
  /** Font size in pixels for this label. */
  fontSize: number;
}

export interface LabelSize {
  tag: string;
  width: number;
  height: number;
}

export interface TagPlacement extends LabelSize {
  /** Horizontal centre of the label, in pixels from the container's left edge. */
  x: number;
  /** Vertical centre of the label, in pixels from the container's top edge. */
  y: number;
  /** True when the label could not be placed and must fall back to flow layout. */
  overflow: boolean;
}

/** Axis-aligned box used for the overlap test. */
interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * Estimate the rendered size of a label.
 *
 * Text width is approximated from the character count; the exact metrics
 * depend on the font actually loaded in the browser, so the placement step
 * keeps a small safety margin around every label.
 */
export function estimateLabelSize(label: TagLabel): LabelSize {
  const textWidth = label.tag.length * label.fontSize * CHAR_WIDTH_FACTOR;
  const countWidth = String(label.count).length * label.fontSize * COUNT_SCALE * COUNT_WIDTH_FACTOR;

  return {
    tag: label.tag,
    width: textWidth + countWidth + GAP_PADDING,
    height: label.fontSize,
  };
}

/** True when two boxes overlap, allowing for the padding margin. */
function boxesOverlap(a: Box, b: Box): boolean {
  return (
    a.left - LABEL_PADDING < b.left + b.width &&
    a.left + a.width + LABEL_PADDING > b.left &&
    a.top - LABEL_PADDING < b.top + b.height &&
    a.top + a.height + LABEL_PADDING > b.top
  );
}

/**
 * Place labels inside a container so that none of them overlap.
 *
 * Labels are sorted by area (largest first) and placed on an outward-growing
 * spiral around the centre. Every candidate slot is tested against the
 * already-placed labels; the first free slot wins. Labels that do not fit
 * anywhere are flagged as `overflow` so the caller can render them in a
 * wrapping flow instead of stacking them on top of each other.
 *
 * The returned array keeps the caller's input order.
 */
export function layoutTagCloud(sizes: LabelSize[], containerWidth: number, containerHeight: number): TagPlacement[] {
  const placements = new Array<TagPlacement>(sizes.length);
  const placed: Box[] = [];

  const centerX = containerWidth / 2;
  const centerY = containerHeight / 2;

  // The spiral reaches FILL_RATIO of the container's half-height, and its
  // horizontal radius follows the container's aspect ratio, so the cloud
  // fills the available space instead of huddling in the middle.
  const maxRadius = (Math.min(containerWidth, containerHeight) / 2) * FILL_RATIO;
  const aspect = containerWidth / containerHeight;

  // Roughly how many rings are needed to hold all labels.
  const ringCount = Math.max(1, Math.ceil(Math.sqrt(sizes.length / 6)));

  const byArea = sizes
    .map((size, index) => ({ size, index }))
    .sort((a, b) => b.size.width * b.size.height - a.size.width * a.size.height);

  for (const { size, index } of byArea) {
    let chosen: Box | null = null;

    for (let ring = 0; ring < MAX_RINGS && !chosen; ring++) {
      const radius = maxRadius * ((ring + 1) / ringCount);
      const rx = radius * aspect;
      const ry = radius;
      const slots = Math.max(8, Math.ceil((2 * Math.PI * Math.max(rx, ry, 1)) / ARC_TARGET));

      for (let slot = 0; slot < slots && !chosen; slot++) {
        const angle = (2 * Math.PI * slot) / slots + ring * 0.37;
        const left = centerX + rx * Math.cos(angle) - size.width / 2;
        const top = centerY + ry * Math.sin(angle) - size.height / 2;

        if (left < 0 || top < 0 || left + size.width > containerWidth || top + size.height > containerHeight) {
          continue;
        }

        const candidate: Box = { left, top, width: size.width, height: size.height };
        if (!placed.some((other) => boxesOverlap(candidate, other))) {
          chosen = candidate;
        }
      }
    }

    const box = chosen ?? {
      left: centerX - size.width / 2,
      top: centerY - size.height / 2,
      width: size.width,
      height: size.height,
    };

    placements[index] = {
      tag: size.tag,
      x: box.left + size.width / 2,
      y: box.top + size.height / 2,
      width: size.width,
      height: size.height,
      overflow: chosen === null,
    };

    placed.push(box);
  }

  return placements;
}
