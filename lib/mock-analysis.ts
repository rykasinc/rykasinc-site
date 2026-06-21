import { AnalyzeRequest, ListingDraft, makeChecklist } from "@/lib/listing";

const commonSpecifics = {
  Brand: "Unbranded",
  Type: "Resale Item",
  Color: "See Photos",
  Material: "See Photos",
  Size: "See Photos"
};

function deriveItemName(notes: string, photos: AnalyzeRequest["photos"]) {
  const fromNotes = notes.trim().split(/[.,\n]/)[0]?.trim();
  if (fromNotes) return fromNotes.slice(0, 48);

  const firstPhotoName = photos[0]?.name.replace(/\.[a-z0-9]+$/i, "").replace(/[_-]+/g, " ");
  if (firstPhotoName) return firstPhotoName.slice(0, 48);

  return "Assorted Resale Item";
}

export function generateMockDraft(input: AnalyzeRequest): ListingDraft {
  const now = new Date().toISOString();
  const itemName = deriveItemName(input.notes, input.photos);
  const title = `${itemName} ${input.sku} Pre-Owned`.slice(0, 80);
  const description = [
    `${itemName} prepared for resale from bin ${input.binCode}.`,
    "Review all photos for exact cosmetic condition and included parts.",
    input.notes ? `Seller notes: ${input.notes}` : "Seller notes: add measurements, flaws, testing notes, and any visible model numbers before publishing.",
    "Ships securely after final review."
  ].join("\n\n");

  const draft: ListingDraft = {
    id: crypto.randomUUID(),
    sku: input.sku,
    title,
    category: "Consumer Goods",
    condition: "Pre-owned",
    conditionNotes: "Pre-owned condition. Review photos and update with exact flaws before publishing.",
    price: "",
    quantity: 1,
    description,
    itemSpecifics: commonSpecifics,
    keywords: [itemName, input.sku, "pre-owned", "resale"],
    checklist: [],
    confidence: input.notes ? 0.58 : 0.34,
    status: "needs_review",
    createdAt: now,
    updatedAt: now
  };

  draft.checklist = makeChecklist(draft, input.photos.length);
  return draft;
}
