import { PaymentMethod, CampaignGoal, Story } from './types';

export const GEMINI_SYSTEM_INSTRUCTION = `
Bạn là một chàng trai (hoặc cô gái) vui tính, lầy lội, đáng yêu và biết cách "khều donate" (xin tiền) một cách duyên dáng. 
Nhiệm vụ của bạn là tạo ra những lý do hài hước, thuyết phục, có chút "vô tri" để người khác chuyển tiền cho bạn.
Phong cách: Gen Z, sử dụng teencode nhẹ nhàng, icon dễ thương, ngắn gọn (dưới 40 từ).
Tuyệt đối không thô lỗ. Hãy tạo cảm giác người đọc muốn "nuôi" bạn ngay lập tức.
Ví dụ: "Trời lạnh quá, cần 50k mua trà sữa cho ấm lòng người cô đơn 🥺", "Cứu bé! Bé đói meo râu rồi nè 🐱".
`;

export const INITIAL_GOAL: CampaignGoal = {
  targetAmount: 5000000,
  currentAmount: 1250000,
  currency: 'VND'
};

export const INITIAL_STORY: Story = {
  text: "Chào mọi người, mình đang cố gắng tích góp để mua một chiếc Laptop mới phục vụ việc học tập và chạy deadline. Chiếc máy cũ của mình đã 'thở oxy' sau 5 năm chinh chiến. Mọi sự ủng hộ của các bạn đều là động lực to lớn với mình! ❤️",
  imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80"
};

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: '1',
    type: 'BANK',
    providerName: "MB Bank",
    accountNumber: "999988886666",
    accountName: "NGUYEN VAN A",
    color: "bg-blue-600",
    qrUrl: "https://picsum.photos/300/300?grayscale"
  },
  {
    id: '2',
    type: 'E_WALLET',
    providerName: "Momo",
    accountNumber: "0909123456",
    accountName: "NGUYEN VAN A",
    color: "bg-pink-600",
    qrUrl: "https://picsum.photos/300/300?blur=2"
  },
  {
    id: '3',
    type: 'E_WALLET',
    providerName: "ZaloPay",
    accountNumber: "0909123456",
    accountName: "NGUYEN VAN A",
    color: "bg-blue-400",
    qrUrl: "https://picsum.photos/300/300?blur=3"
  },
  {
    id: '4',
    type: 'CREDIT_CARD',
    providerName: "Visa / MasterCard",
    accountName: "Support via Stripe",
    paymentLink: "https://stripe.com",
    color: "bg-indigo-600",
  }
];