export interface Skill {
  _id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  subCategory: string;
  tags: string[];
  aliases: string[];
  icon: string | null;
  status: "pending" | "approved" | "rejected" | "archived";
  createdBy: string | null;
  reviewedBy: string | null;
  revieweAt: Date | null;
  rejectionReason: string;
  createdAt: string;
  updatedAt: string;
}
