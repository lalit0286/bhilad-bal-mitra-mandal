export type PaymentMode = 'Cash' | 'Online' | 'Both';

export interface CollectionEntry {
  id: string;
  srNo: number;
  name: string;
  amount: number;
  mode: PaymentMode;
  remarks: string;
  date: string;
}

export interface DailyCollection {
  id: string;
  date: string;
  cash: number;
  online: number;
  remarks: string;
}

export interface MahaprasadDonor {
  id: string;
  srNo: number;
  name: string;
  item: string;
  quantity: string;
  modeOfPayment: PaymentMode;
  remarks: string;
}

export interface Banner {
  id: string;
  srNo: number;
  name: string;
  quantity: number;
  type: string;
  location: string;
  status: 'Pending' | 'Placed' | 'Returned';
}

export interface Task {
  id: string;
  srNo: number;
  task: string;
  teamMembers: string;
  date: string;
  status: 'Pending' | 'In Progress' | 'Done';
  remarks: string;
}

const initialCollections: CollectionEntry[] = [
  { id: '1', srNo: 1, name: 'Sanket Tandel', amount: 21000, mode: 'Cash', remarks: '', date: '2026-01-01' },
  { id: '2', srNo: 2, name: 'Tapani', amount: 2500, mode: 'Cash', remarks: '', date: '2026-01-01' },
  { id: '3', srNo: 3, name: 'Sakoo', amount: 5100, mode: 'Cash', remarks: '', date: '2026-01-01' },
  { id: '4', srNo: 4, name: 'Ajay Mekhiya', amount: 5555, mode: 'Online', remarks: '', date: '2026-01-01' },
  { id: '5', srNo: 5, name: 'Jay', amount: 2501, mode: 'Online', remarks: '', date: '2026-01-01' },
  { id: '6', srNo: 6, name: 'Raj Patel', amount: 5551, mode: 'Online', remarks: '', date: '2026-01-01' },
  { id: '7', srNo: 7, name: 'Govind Bhai', amount: 501, mode: 'Cash', remarks: '', date: '2026-01-01' },
  { id: '8', srNo: 8, name: 'Jiten Aluminium', amount: 1100, mode: 'Cash', remarks: '', date: '2026-01-01' },
  { id: '9', srNo: 9, name: 'Akhshay Rajput', amount: 1100, mode: 'Cash', remarks: '', date: '2026-01-01' },
  { id: '10', srNo: 10, name: 'Bhushan Bhai', amount: 2100, mode: 'Cash', remarks: '', date: '2026-01-01' },
  { id: '11', srNo: 11, name: 'Hotel Avadh', amount: 2500, mode: 'Online', remarks: '', date: '2026-01-01' },
  { id: '12', srNo: 12, name: 'Ravi Dairy', amount: 2500, mode: 'Cash', remarks: '', date: '2026-01-01' },
  { id: '13', srNo: 13, name: 'Vipul Bhai', amount: 500, mode: 'Cash', remarks: 'Asopalav', date: '2026-01-01' },
  { id: '14', srNo: 14, name: 'Shivlal Parasmani', amount: 2100, mode: 'Cash', remarks: '', date: '2026-01-01' },
  { id: '15', srNo: 15, name: 'Antony Bhai', amount: 1100, mode: 'Cash', remarks: '', date: '2026-01-01' },
  { id: '16', srNo: 16, name: 'Vinod Bhai L.', amount: 2500, mode: 'Online', remarks: '', date: '2026-01-01' },
  { id: '17', srNo: 17, name: 'Radhey Construction', amount: 2500, mode: 'Cash', remarks: 'Kankavati', date: '2026-01-01' },
  { id: '18', srNo: 18, name: 'Jitesh Pathak', amount: 2100, mode: 'Cash', remarks: 'Kankavati', date: '2026-01-01' },
  { id: '19', srNo: 19, name: 'Dragon Bite', amount: 2500, mode: 'Cash', remarks: '', date: '2026-01-01' },
  { id: '20', srNo: 20, name: 'Bakul Bhai', amount: 1100, mode: 'Cash', remarks: '', date: '2026-01-01' },
  { id: '21', srNo: 21, name: 'Dinesh Bhai', amount: 251, mode: 'Cash', remarks: 'Parasdarshan', date: '2026-01-01' },
  { id: '22', srNo: 22, name: 'Sharnaji K.', amount: 2500, mode: 'Cash', remarks: '', date: '2026-01-01' },
  { id: '23', srNo: 23, name: 'Hotel Samrajya', amount: 5000, mode: 'Cash', remarks: '', date: '2026-01-01' },
  { id: '24', srNo: 24, name: 'Amrat Medical', amount: 1100, mode: 'Cash', remarks: 'Sai Yogi', date: '2026-01-01' },
  { id: '25', srNo: 25, name: 'Panva Monu', amount: 2500, mode: 'Online', remarks: '', date: '2026-01-01' },
  { id: '26', srNo: 26, name: 'Bhanesh Solanki', amount: 2500, mode: 'Online', remarks: '', date: '2026-01-01' },
  { id: '27', srNo: 27, name: 'Suraj Jangid', amount: 2500, mode: 'Online', remarks: '', date: '2026-01-01' },
  { id: '28', srNo: 28, name: 'Hansraj Kaka', amount: 1100, mode: 'Online', remarks: '', date: '2026-01-01' },
  { id: '29', srNo: 29, name: 'Sarkar', amount: 2500, mode: 'Online', remarks: '', date: '2026-01-01' },
  { id: '30', srNo: 30, name: 'Anil CG', amount: 1100, mode: 'Cash', remarks: 'Suncity', date: '2026-01-01' },
  { id: '31', srNo: 31, name: 'Pintu Bhai', amount: 1100, mode: 'Online', remarks: 'Suncity', date: '2026-01-01' },
  { id: '32', srNo: 32, name: 'Bhanesh Bhai', amount: 2100, mode: 'Online', remarks: 'Suncity', date: '2026-01-01' },
  { id: '33', srNo: 33, name: 'Shailu Bhai', amount: 2100, mode: 'Online', remarks: '', date: '2026-01-01' },
  { id: '34', srNo: 34, name: 'Jagdish Patel', amount: 501, mode: 'Online', remarks: 'Tirupati', date: '2026-01-01' },
  { id: '35', srNo: 35, name: 'Hasya Chanat', amount: 1100, mode: 'Online', remarks: '', date: '2026-01-01' },
  { id: '36', srNo: 36, name: 'Manoj Gungaliya', amount: 2100, mode: 'Online', remarks: '', date: '2026-01-01' },
  { id: '37', srNo: 37, name: 'Piyush Singhi', amount: 2500, mode: 'Cash', remarks: '', date: '2026-01-01' },
  { id: '38', srNo: 38, name: 'Ashok Gupta', amount: 1100, mode: 'Cash', remarks: '', date: '2026-01-01' },
  { id: '39', srNo: 39, name: 'Mahalakni Jewels', amount: 5100, mode: 'Online', remarks: '', date: '2026-01-01' },
  { id: '40', srNo: 40, name: 'Aahar Sandwichi', amount: 1100, mode: 'Online', remarks: '', date: '2026-01-01' },
  { id: '41', srNo: 41, name: 'Somnath Sweets', amount: 2500, mode: 'Cash', remarks: '', date: '2026-01-01' },
  { id: '42', srNo: 42, name: 'Guru Plaza', amount: 1100, mode: 'Online', remarks: '', date: '2026-01-01' },
  { id: '43', srNo: 43, name: 'Metro', amount: 500, mode: 'Online', remarks: '', date: '2026-01-01' },
  { id: '44', srNo: 44, name: 'Shivneri', amount: 500, mode: 'Online', remarks: '', date: '2026-01-01' },
  { id: '45', srNo: 45, name: 'Hitesh Bhai Kitawat', amount: 1100, mode: 'Cash', remarks: '', date: '2026-01-01' },
  { id: '46', srNo: 46, name: 'Hardik Bazaar', amount: 2500, mode: 'Cash', remarks: '', date: '2026-01-01' },
  { id: '47', srNo: 47, name: 'Hiren Patel', amount: 1000, mode: 'Cash', remarks: '', date: '2026-01-01' },
  { id: '48', srNo: 48, name: 'Manisha Packaging', amount: 10101, mode: 'Online', remarks: '', date: '2026-01-01' },
  { id: '49', srNo: 49, name: 'Pandey Ji', amount: 2100, mode: 'Cash', remarks: '', date: '2026-01-01' },
  { id: '50', srNo: 50, name: 'Bhavin Bhai', amount: 11000, mode: 'Cash', remarks: '', date: '2026-01-01' },
  { id: '51', srNo: 51, name: 'Pankaj Rai', amount: 1100, mode: 'Online', remarks: '', date: '2026-01-01' },
  { id: '52', srNo: 52, name: 'Rakesh Rai', amount: 5000, mode: 'Online', remarks: '', date: '2026-01-01' },
  { id: '53', srNo: 53, name: 'Bala Rai', amount: 21000, mode: 'Online', remarks: '', date: '2026-01-01' },
  { id: '54', srNo: 54, name: 'Suncity Deepak', amount: 11000, mode: 'Online', remarks: '', date: '2026-01-01' },
  { id: '55', srNo: 55, name: 'Amit Bhosale (Alpesh)', amount: 5000, mode: 'Online', remarks: '', date: '2026-01-01' },
  { id: '56', srNo: 56, name: 'Jivanji Junaid', amount: 5000, mode: 'Online', remarks: '', date: '2026-01-01' },
  { id: '57', srNo: 57, name: 'Dhaval Suncity', amount: 2500, mode: 'Cash', remarks: '', date: '2026-01-01' },
  { id: '58', srNo: 58, name: 'Shree Ganesh / Panva', amount: 2101, mode: 'Online', remarks: '', date: '2026-01-01' },
  { id: '59', srNo: 59, name: 'Hotel Radhe', amount: 5000, mode: 'Online', remarks: '', date: '2026-01-01' },
];

const initialBanners: Banner[] = [
  { id:'b1', srNo:1, name:'Mahaprasad Banner', quantity:3, type:'Banner', location:'', status:'Pending' },
  { id:'b2', srNo:2, name:'Function Banner', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b3', srNo:3, name:'Amantran Flex', quantity:1, type:'Flex', location:'', status:'Pending' },
  { id:'b4', srNo:4, name:'Shree Bajrang Auto', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b5', srNo:5, name:'Hotel Radhe', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b6', srNo:6, name:'Shree Ganesh Auto', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b7', srNo:7, name:'Bhavin Bhandari', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b8', srNo:8, name:'Mango Company', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b9', srNo:9, name:'Sai Furniture', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b10', srNo:10, name:'Sai Beauty Boutique Parul', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b11', srNo:11, name:'Suncity Gate', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b12', srNo:12, name:'Mandal Gate Name', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b13', srNo:13, name:'Junaid Jivanji Showroom', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b14', srNo:14, name:'1984 Showroom', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b15', srNo:15, name:'Dulgesh Singh', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b16', srNo:16, name:'Laxmi Jewellers', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b17', srNo:17, name:'Sun Exotica', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b18', srNo:18, name:'Avadh Food Hub', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b19', srNo:19, name:"Friend's Art – Ajay Sonu", quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b20', srNo:20, name:'Shree Balaji Xerox', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b21', srNo:21, name:'Bhilad Electronics', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b22', srNo:22, name:"Shree Somnath Sweet's", quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b23', srNo:23, name:'Nr Vidya Mandir', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b24', srNo:24, name:'Sunil Bhau Nasta', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b25', srNo:25, name:'Hotel Samrajya', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b26', srNo:26, name:'Kapil Jadan', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b27', srNo:27, name:'Manoj Saloon', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b28', srNo:28, name:'Hotel Jalaram Kathiyavadi', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b29', srNo:29, name:"Maharaja Sweet's", quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b30', srNo:30, name:'Dhyani Foods', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b31', srNo:31, name:'Candid Chinese', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b32', srNo:32, name:"Shreeji Sweet's", quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b33', srNo:33, name:'Dragon Bite', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b34', srNo:34, name:'Bhagwan CCTV', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b35', srNo:35, name:'Shiv Shakti Roadlines', quantity:1, type:'Banner', location:'', status:'Pending' },
  { id:'b36', srNo:36, name:'Maa Auto Mobiles', quantity:1, type:'Banner', location:'', status:'Pending' },
];

const initialTasks: Task[] = [
  { id:'t1', srNo:1, task:'DJ Budget Done 45k to 50k', teamMembers:'', date:'', status:'Pending', remarks:'' },
  { id:'t2', srNo:2, task:'Collection Team – Companies / Listing', teamMembers:'', date:'', status:'Pending', remarks:'' },
  { id:'t3', srNo:3, task:'Collection Team – Door to Door', teamMembers:'', date:'', status:'Pending', remarks:'' },
  { id:'t4', srNo:4, task:'Invitation Distribution', teamMembers:'', date:'', status:'Pending', remarks:'' },
  { id:'t5', srNo:5, task:'Members Fees Contribution Discussion', teamMembers:'', date:'', status:'Pending', remarks:'' },
  { id:'t6', srNo:6, task:'Mandap Cleaning – All Members', teamMembers:'', date:'', status:'Pending', remarks:'' },
  { id:'t7', srNo:7, task:'Banners Shifting Team', teamMembers:'', date:'', status:'Pending', remarks:'' },
  { id:'t8', srNo:8, task:'Aagman Preparations Team', teamMembers:'', date:'', status:'Pending', remarks:'' },
  { id:'t9', srNo:9, task:'Sthapana Prasad Packet Sticker / Distribution Team', teamMembers:'', date:'', status:'Pending', remarks:'' },
  { id:'t10', srNo:10, task:'Early Morning Mahaprasad Vegetables Team', teamMembers:'', date:'', status:'Pending', remarks:'' },
  { id:'t11', srNo:11, task:'Mahaprasad Preparations se leke khatam hone tak with Cleaning', teamMembers:'All Members', date:'', status:'Pending', remarks:'' },
  { id:'t12', srNo:12, task:'Maha Arti / Garba / Nasta', teamMembers:'', date:'', status:'Pending', remarks:'' },
  { id:'t13', srNo:13, task:'Visarjan Preparation / Prasad Packing', teamMembers:'', date:'', status:'Pending', remarks:'' },
  { id:'t14', srNo:14, task:'Path Poojan Date', teamMembers:'', date:'', status:'Pending', remarks:'' },
  { id:'t15', srNo:15, task:'Mandap Poojan', teamMembers:'', date:'', status:'Pending', remarks:'' },
];

export const STORAGE_KEYS = {
  collections: 'bmm_collections',
  daily: 'bmm_daily',
  mahaprasad: 'bmm_mahaprasad',
  banners: 'bmm_banners',
  tasks: 'bmm_tasks',
};

function load<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch { return fallback; }
}

export function save<T>(key: string, data: T) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(data));
}

export function loadCollections(): CollectionEntry[] { return load(STORAGE_KEYS.collections, initialCollections); }
export function loadDaily(): DailyCollection[] { return load(STORAGE_KEYS.daily, []); }
export function loadMahaprasad(): MahaprasadDonor[] { return load(STORAGE_KEYS.mahaprasad, []); }
export function loadBanners(): Banner[] { return load(STORAGE_KEYS.banners, initialBanners); }
export function loadTasks(): Task[] { return load(STORAGE_KEYS.tasks, initialTasks); }
