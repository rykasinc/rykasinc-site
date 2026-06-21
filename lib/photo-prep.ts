import type { PhotoPrepReport } from "@/lib/listing";

type LoadedImage = {
  image: HTMLImageElement;
  width: number;
  height: number;
};

export type PhotoPrepResult = {
  originalDataUrl: string;
  enhancedDataUrl: string;
  report: PhotoPrepReport;
};

const SOURCE_MAX_EDGE = 1800;
const OUTPUT_SIZE = 1600;
const JPEG_QUALITY = 0.9;

async function loadImage(dataUrl: string): Promise<LoadedImage> {
  const image = new Image();
  image.src = dataUrl;
  await image.decode();
  return {
    image,
    width: image.naturalWidth,
    height: image.naturalHeight
  };
}

function clamp(value: number, min = 0, max = 255) {
  return Math.max(min, Math.min(max, value));
}

function averageCornerColor(data: Uint8ClampedArray, width: number, height: number) {
  const patch = Math.max(12, Math.round(Math.min(width, height) * 0.035));
  const corners = [
    [0, 0],
    [width - patch, 0],
    [0, height - patch],
    [width - patch, height - patch]
  ];
  let r = 0;
  let g = 0;
  let b = 0;
  let count = 0;

  for (const [startX, startY] of corners) {
    for (let y = startY; y < startY + patch; y += 3) {
      for (let x = startX; x < startX + patch; x += 3) {
        const index = (y * width + x) * 4;
        r += data[index];
        g += data[index + 1];
        b += data[index + 2];
        count++;
      }
    }
  }

  return { r: r / count, g: g / count, b: b / count };
}

function colorDistance(r: number, g: number, b: number, bg: { r: number; g: number; b: number }) {
  return Math.abs(r - bg.r) + Math.abs(g - bg.g) + Math.abs(b - bg.b);
}

function findProductBounds(imageData: ImageData) {
  const { data, width, height } = imageData;
  const bg = averageCornerColor(data, width, height);
  const threshold = 52;
  let minX = width;
  let minY = height;
  let maxX = 0;
  let maxY = 0;
  let hits = 0;

  for (let y = 0; y < height; y += 4) {
    for (let x = 0; x < width; x += 4) {
      const index = (y * width + x) * 4;
      const diff = colorDistance(data[index], data[index + 1], data[index + 2], bg);
      if (diff > threshold) {
        minX = Math.min(minX, x);
        minY = Math.min(minY, y);
        maxX = Math.max(maxX, x);
        maxY = Math.max(maxY, y);
        hits++;
      }
    }
  }

  if (!hits) {
    return { x: 0, y: 0, width, height, cropApplied: false };
  }

  const pad = Math.round(Math.max(maxX - minX, maxY - minY) * 0.08);
  const x = Math.max(0, minX - pad);
  const y = Math.max(0, minY - pad);
  const right = Math.min(width, maxX + pad);
  const bottom = Math.min(height, maxY + pad);
  const cropWidth = Math.max(1, right - x);
  const cropHeight = Math.max(1, bottom - y);
  const cropArea = (cropWidth * cropHeight) / (width * height);
  const marginSaved = x > 20 || y > 20 || width - right > 20 || height - bottom > 20;
  const cropApplied = cropArea > 0.08 && cropArea < 0.94 && marginSaved;

  return cropApplied ? { x, y, width: cropWidth, height: cropHeight, cropApplied } : { x: 0, y: 0, width, height, cropApplied: false };
}

function luminance(r: number, g: number, b: number) {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function percentile(values: number[], p: number) {
  if (!values.length) return 0;
  values.sort((a, b) => a - b);
  return values[Math.min(values.length - 1, Math.max(0, Math.floor(values.length * p)))];
}

function analyze(data: Uint8ClampedArray) {
  const lumas: number[] = [];
  let total = 0;
  let totalSquared = 0;
  let sharpness = 0;
  let samples = 0;

  for (let index = 0; index < data.length; index += 16) {
    const luma = luminance(data[index], data[index + 1], data[index + 2]);
    lumas.push(luma);
    total += luma;
    totalSquared += luma * luma;
    samples++;
  }

  const average = total / Math.max(1, samples);
  const variance = totalSquared / Math.max(1, samples) - average * average;
  const contrast = Math.sqrt(Math.max(0, variance));

  for (let index = 0; index < data.length - 20; index += 80) {
    sharpness += Math.abs(luminance(data[index], data[index + 1], data[index + 2]) - luminance(data[index + 16], data[index + 17], data[index + 18]));
  }

  return {
    average,
    black: percentile(lumas, 0.01),
    white: percentile(lumas, 0.985),
    contrast,
    sharpness: sharpness / Math.max(1, data.length / 80)
  };
}

function enhanceImageData(imageData: ImageData) {
  const { data } = imageData;
  const stats = analyze(data);
  const span = Math.max(70, stats.white - stats.black);
  const contrastBoost = 1.06;
  let rTotal = 0;
  let gTotal = 0;
  let bTotal = 0;
  let samples = 0;

  for (let index = 0; index < data.length; index += 20) {
    rTotal += data[index];
    gTotal += data[index + 1];
    bTotal += data[index + 2];
    samples++;
  }

  const gray = (rTotal + gTotal + bTotal) / Math.max(1, samples * 3);
  const rGain = clamp(gray / Math.max(1, rTotal / samples), 0.9, 1.12);
  const gGain = clamp(gray / Math.max(1, gTotal / samples), 0.9, 1.12);
  const bGain = clamp(gray / Math.max(1, bTotal / samples), 0.9, 1.12);

  for (let index = 0; index < data.length; index += 4) {
    let r = ((data[index] * rGain - stats.black) / span) * 255;
    let g = ((data[index + 1] * gGain - stats.black) / span) * 255;
    let b = ((data[index + 2] * bGain - stats.black) / span) * 255;
    const avg = (r + g + b) / 3;
    r = avg + (r - avg) * 1.04;
    g = avg + (g - avg) * 1.04;
    b = avg + (b - avg) * 1.04;
    data[index] = clamp((r - 128) * contrastBoost + 132);
    data[index + 1] = clamp((g - 128) * contrastBoost + 132);
    data[index + 2] = clamp((b - 128) * contrastBoost + 132);
  }

  return stats;
}

function sharpen(imageData: ImageData) {
  const { data, width, height } = imageData;
  const copy = new Uint8ClampedArray(data);
  const amount = 0.22;

  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const index = (y * width + x) * 4;
      for (let channel = 0; channel < 3; channel++) {
        const center = copy[index + channel];
        const neighborAverage =
          (copy[index - 4 + channel] + copy[index + 4 + channel] + copy[index - width * 4 + channel] + copy[index + width * 4 + channel]) / 4;
        data[index + channel] = clamp(center + (center - neighborAverage) * amount);
      }
    }
  }
}

function buildReport(cropApplied: boolean, before: ReturnType<typeof analyze>, after: ReturnType<typeof analyze>): PhotoPrepReport {
  const notes: string[] = [];
  if (cropApplied) notes.push("Auto-cropped product area");
  if (before.average < 95) notes.push("Brightened low exposure");
  if (before.average > 205) notes.push("Protected bright background");
  if (after.contrast > before.contrast + 4) notes.push("Improved contrast");

  const blurRisk = after.sharpness < 4.5 ? "high" : after.sharpness < 7 ? "medium" : "low";
  if (blurRisk !== "low") notes.push("Check focus before publishing");

  return {
    cropApplied,
    brightness: Math.round(after.average),
    contrast: Math.round(after.contrast),
    sharpness: Number(after.sharpness.toFixed(1)),
    blurRisk,
    notes: notes.length ? notes : ["Listing-ready enhancement applied"]
  };
}

export async function prepProductPhoto(dataUrl: string): Promise<PhotoPrepResult> {
  const loaded = await loadImage(dataUrl);
  const scale = Math.min(1, SOURCE_MAX_EDGE / Math.max(loaded.width, loaded.height));
  const sourceCanvas = document.createElement("canvas");
  sourceCanvas.width = Math.max(1, Math.round(loaded.width * scale));
  sourceCanvas.height = Math.max(1, Math.round(loaded.height * scale));
  const sourceContext = sourceCanvas.getContext("2d", { willReadFrequently: true });
  if (!sourceContext) {
    return {
      originalDataUrl: dataUrl,
      enhancedDataUrl: dataUrl,
      report: {
        cropApplied: false,
        brightness: 0,
        contrast: 0,
        sharpness: 0,
        blurRisk: "medium",
        notes: ["Could not process this image"]
      }
    };
  }

  sourceContext.drawImage(loaded.image, 0, 0, sourceCanvas.width, sourceCanvas.height);
  const sourceData = sourceContext.getImageData(0, 0, sourceCanvas.width, sourceCanvas.height);
  const bounds = findProductBounds(sourceData);
  const originalDataUrl = sourceCanvas.toDataURL("image/jpeg", JPEG_QUALITY);

  const outputCanvas = document.createElement("canvas");
  outputCanvas.width = OUTPUT_SIZE;
  outputCanvas.height = OUTPUT_SIZE;
  const outputContext = outputCanvas.getContext("2d", { willReadFrequently: true });
  if (!outputContext) {
    return {
      originalDataUrl,
      enhancedDataUrl: originalDataUrl,
      report: {
        cropApplied: false,
        brightness: 0,
        contrast: 0,
        sharpness: 0,
        blurRisk: "medium",
        notes: ["Could not process this image"]
      }
    };
  }

  outputContext.fillStyle = "#ffffff";
  outputContext.fillRect(0, 0, OUTPUT_SIZE, OUTPUT_SIZE);

  const targetPadding = OUTPUT_SIZE * 0.075;
  const drawable = OUTPUT_SIZE - targetPadding * 2;
  const fit = Math.min(drawable / bounds.width, drawable / bounds.height);
  const targetWidth = Math.round(bounds.width * fit);
  const targetHeight = Math.round(bounds.height * fit);
  const targetX = Math.round((OUTPUT_SIZE - targetWidth) / 2);
  const targetY = Math.round((OUTPUT_SIZE - targetHeight) / 2);

  outputContext.drawImage(sourceCanvas, bounds.x, bounds.y, bounds.width, bounds.height, targetX, targetY, targetWidth, targetHeight);

  const outputData = outputContext.getImageData(0, 0, OUTPUT_SIZE, OUTPUT_SIZE);
  const before = analyze(outputData.data);
  enhanceImageData(outputData);
  sharpen(outputData);
  const after = analyze(outputData.data);
  outputContext.putImageData(outputData, 0, 0);

  return {
    originalDataUrl,
    enhancedDataUrl: outputCanvas.toDataURL("image/jpeg", JPEG_QUALITY),
    report: buildReport(bounds.cropApplied, before, after)
  };
}
