export type ListingStatus = "draft" | "ready" | "needs_review" | "posted";

export type ListingDraft = {
  id: string;
  sku: string;
  title: string;
  category: string;
  condition: string;
  conditionNotes: string;
  price: string;
  quantity: number;
  description: string;
  itemSpecifics: Record<string, string>;
  keywords: string[];
  checklist: QualityCheck[];
  confidence: number;
  status: ListingStatus;
  createdAt: string;
  updatedAt: string;
};

export type QualityCheck = {
  id: string;
  label: string;
  passed: boolean;
  severity: "info" | "warning" | "blocker";
};

export type PhotoAsset = {
  id: string;
  name: string;
  previewUrl: string;
  dataUrl: string;
  originalDataUrl?: string;
  size: number;
  enhanced?: boolean;
  prep?: PhotoPrepReport;
};

export type PhotoPrepReport = {
  cropApplied: boolean;
  brightness: number;
  contrast: number;
  sharpness: number;
  blurRisk: "low" | "medium" | "high";
  notes: string[];
};

export type InventoryItem = {
  id: string;
  binCode: string;
  sku: string;
  notes: string;
  photos: PhotoAsset[];
  draft: ListingDraft;
};

export type AnalyzeRequest = {
  sku: string;
  binCode: string;
  notes: string;
  photos: Pick<PhotoAsset, "name" | "dataUrl" | "size">[];
};

export type AnalyzeResponse = {
  ok: boolean;
  draft?: ListingDraft;
  error?: string;
};

export function makeChecklist(draft: Pick<ListingDraft, "title" | "price" | "condition" | "description" | "itemSpecifics">, photoCount: number): QualityCheck[] {
  const titleLength = draft.title.trim().length;
  const numericPrice = Number(draft.price);
  const specificsCount = Object.values(draft.itemSpecifics).filter(Boolean).length;

  return [
    {
      id: "photos",
      label: photoCount >= 3 ? "Photo set has multiple angles" : "Add more photos before publishing",
      passed: photoCount >= 3,
      severity: photoCount >= 2 ? "warning" : "blocker"
    },
    {
      id: "title",
      label: titleLength > 0 && titleLength <= 80 ? "Title fits eBay's 80 character limit" : "Title must be 1-80 characters",
      passed: titleLength > 0 && titleLength <= 80,
      severity: "blocker"
    },
    {
      id: "price",
      label: numericPrice > 0 ? "Price is set" : "Set a sale price",
      passed: numericPrice > 0,
      severity: "blocker"
    },
    {
      id: "condition",
      label: draft.condition ? "Condition selected" : "Select item condition",
      passed: Boolean(draft.condition),
      severity: "blocker"
    },
    {
      id: "description",
      label: draft.description.trim().length >= 80 ? "Description has buyer context" : "Add a fuller description",
      passed: draft.description.trim().length >= 80,
      severity: "warning"
    },
    {
      id: "specifics",
      label: specificsCount >= 3 ? "Core item specifics are filled" : "Add brand, type, size, color, or material",
      passed: specificsCount >= 3,
      severity: "warning"
    }
  ];
}

export function createBlankDraft(sku: string): ListingDraft {
  const now = new Date().toISOString();
  const draft: ListingDraft = {
    id: crypto.randomUUID(),
    sku,
    title: "",
    category: "",
    condition: "Pre-owned",
    conditionNotes: "",
    price: "",
    quantity: 1,
    description: "",
    itemSpecifics: {
      Brand: "",
      Type: "",
      Color: "",
      Material: "",
      Size: ""
    },
    keywords: [],
    checklist: [],
    confidence: 0,
    status: "draft",
    createdAt: now,
    updatedAt: now
  };
  draft.checklist = makeChecklist(draft, 0);
  return draft;
}

export function createItem(sequence: number, binCode: string): InventoryItem {
  const suffix = String.fromCharCode(64 + Math.min(Math.max(sequence, 1), 26));
  const sku = `${binCode}-${suffix}`;
  return {
    id: crypto.randomUUID(),
    binCode,
    sku,
    notes: "",
    photos: [],
    draft: createBlankDraft(sku)
  };
}
