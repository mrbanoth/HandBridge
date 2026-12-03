export type HelpRequest = {
  id: string;
  title: string;
  category: string;
  location: string;
  description: string;
  type: "Volunteer" | "Paid";
  budget?: number;
  postedBy: string;
  createdAt: string;
  status: "Open" | "In progress" | "Completed";
};
export const categories = ["Daily Needs", "Education", "Technology", "Transport", "Home & Repairs", "Community", "Other"];
export const requests: HelpRequest[] = [
  { id: "HB-1001", title: "Help a senior set up their smartphone", category: "Technology", location: "Banjara Hills, Hyderabad", description: "Looking for a patient volunteer who can help my grandfather set up messaging and video calls. About an hour this weekend.", type: "Volunteer", postedBy: "Ananya", createdAt: "2026-12-01", status: "Open" },
  { id: "HB-1002", title: "Weekend math tutoring for two students", category: "Education", location: "Gachibowli, Hyderabad", description: "Seeking a friendly tutor for grade 8 math. Flexible Saturday afternoon schedule.", type: "Paid", budget: 800, postedBy: "Rohan", createdAt: "2026-12-02", status: "Open" },
  { id: "HB-1003", title: "Community garden cleanup", category: "Community", location: "Kondapur, Hyderabad", description: "Join a small neighborhood group to clean and plant our shared green space. Gloves and supplies provided.", type: "Volunteer", postedBy: "Green Circle", createdAt: "2026-12-02", status: "Open" },
  { id: "HB-1004", title: "Assemble two bookshelves", category: "Home & Repairs", location: "Madhapur, Hyderabad", description: "Need help assembling flat-pack shelves. Tools are available and it should take around two hours.", type: "Paid", budget: 1200, postedBy: "Meera", createdAt: "2026-12-02", status: "Open" },
  { id: "HB-1005", title: "Collect donated books for a local library", category: "Transport", location: "Secunderabad, Hyderabad", description: "Need a person with a small vehicle to collect three boxes of donated books and drop them at a reading center.", type: "Volunteer", postedBy: "Open Pages", createdAt: "2026-11-30", status: "Open" },
  { id: "HB-1006", title: "Weekly grocery assistance", category: "Daily Needs", location: "Jubilee Hills, Hyderabad", description: "Seeking someone who can assist with a grocery list and delivery once a week.", type: "Paid", budget: 500, postedBy: "Saira", createdAt: "2026-12-01", status: "Open" }
];
export const currency = (v: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(v);
