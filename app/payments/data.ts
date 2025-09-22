export interface Payment {
  id: string;
  email: string;
  amount: number;
  status: "pending" | "processing" | "success" | "failed";
}

export const payments: Payment[] = [
  { id: "1", email: "alice@example.com", amount: 1200, status: "pending" },
  { id: "2", email: "bob@example.com", amount: 450, status: "success" },
  { id: "3", email: "carol@example.com", amount: 300, status: "failed" },
  { id: "4", email: "dave@example.com", amount: 980, status: "processing" },
  { id: "5", email: "eve@example.com", amount: 760, status: "pending" },
  { id: "6", email: "frank@example.com", amount: 500, status: "success" },
  { id: "7", email: "grace@example.com", amount: 1450, status: "failed" },
  { id: "8", email: "heidi@example.com", amount: 870, status: "processing" },
  { id: "9", email: "ivan@example.com", amount: 120, status: "pending" },
  { id: "10", email: "judy@example.com", amount: 1350, status: "success" },
  { id: "11", email: "ken@example.com", amount: 230, status: "failed" },
  { id: "12", email: "laura@example.com", amount: 990, status: "processing" },
  { id: "13", email: "mallory@example.com", amount: 600, status: "pending" },
  { id: "14", email: "nick@example.com", amount: 400, status: "success" },
  { id: "15", email: "olivia@example.com", amount: 780, status: "failed" },
  { id: "16", email: "peggy@example.com", amount: 150, status: "processing" },
  { id: "17", email: "quentin@example.com", amount: 880, status: "pending" },
  { id: "18", email: "ruth@example.com", amount: 310, status: "success" },
  { id: "19", email: "sam@example.com", amount: 560, status: "failed" },
  { id: "20", email: "trudy@example.com", amount: 450, status: "processing" },
  { id: "21", email: "ursula@example.com", amount: 1050, status: "pending" },
  { id: "22", email: "victor@example.com", amount: 640, status: "success" },
  { id: "23", email: "wendy@example.com", amount: 730, status: "failed" },
  { id: "24", email: "xavier@example.com", amount: 210, status: "processing" },
  { id: "25", email: "yvonne@example.com", amount: 920, status: "pending" },
  { id: "26", email: "zach@example.com", amount: 340, status: "success" },
  { id: "27", email: "aaron@example.com", amount: 760, status: "failed" },
  { id: "28", email: "bella@example.com", amount: 980, status: "processing" },
  { id: "29", email: "charlie@example.com", amount: 410, status: "pending" },
  { id: "30", email: "diana@example.com", amount: 530, status: "success" },
  { id: "31", email: "edward@example.com", amount: 640, status: "failed" },
  { id: "32", email: "fiona@example.com", amount: 870, status: "processing" },
  { id: "33", email: "george@example.com", amount: 990, status: "pending" },
  { id: "34", email: "hannah@example.com", amount: 180, status: "success" },
  { id: "35", email: "ian@example.com", amount: 570, status: "failed" },
  { id: "36", email: "jane@example.com", amount: 330, status: "processing" },
  { id: "37", email: "kyle@example.com", amount: 760, status: "pending" },
  { id: "38", email: "linda@example.com", amount: 240, status: "success" },
  { id: "39", email: "mike@example.com", amount: 460, status: "failed" },
  { id: "40", email: "nina@example.com", amount: 690, status: "processing" },
  { id: "41", email: "oscar@example.com", amount: 820, status: "pending" },
  { id: "42", email: "paula@example.com", amount: 1500, status: "success" },
  { id: "43", email: "quentina@example.com", amount: 240, status: "failed" },
  { id: "44", email: "roger@example.com", amount: 770, status: "processing" },
  { id: "45", email: "sophia@example.com", amount: 880, status: "pending" },
  { id: "46", email: "tim@example.com", amount: 390, status: "success" },
  { id: "47", email: "uma@example.com", amount: 520, status: "failed" },
  { id: "48", email: "vicky@example.com", amount: 640, status: "processing" },
  { id: "49", email: "will@example.com", amount: 900, status: "pending" },
  { id: "50", email: "zoe@example.com", amount: 310, status: "success" },
];

export async function getPayments() {
  return payments;
}
