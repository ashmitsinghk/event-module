export type EventRecord = { id: string; category: string; name: string; price?: string; img?: string };

export const baseEvents: EventRecord[] = [
  { id: "e1", category: "Campus", name: "Tech Symposium", price: "₹1099", img: "/brand1.svg" },
  { id: "e2", category: "Events", name: "Cultural Fest", price: "₹1099", img: "/brand2.svg" },
  { id: "e3", category: "Campus", name: "Innovation Workshop", price: "₹899", img: "/brand3.svg" },
  { id: "e4", category: "Events", name: "Sports Meet", price: "₹599", img: "/brand1.svg" },
  
];

export function getEventById(id?: string) {
  if (!id) return undefined;
  return baseEvents.find((e) => e.id === id);
}
