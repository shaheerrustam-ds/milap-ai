// Seeded random for reproducible descriptors
function seededRandom(seed) {
  let s = seed;
  return function () {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function generateDescriptor(seed) {
  const rand = seededRandom(seed);
  const d = new Float32Array(128);
  let norm = 0;
  for (let i = 0; i < 128; i++) {
    d[i] = rand() * 2 - 1;
    norm += d[i] * d[i];
  }
  norm = Math.sqrt(norm);
  for (let i = 0; i < 128; i++) d[i] /= norm;
  return d;
}

// Generate SVG avatar as data URL
function generateAvatar(name, seed) {
  const rand = seededRandom(seed + 999);
  const palettes = [
    { skin: '#D4956A', bg: '#1E3A8A' },
    { skin: '#C4845A', bg: '#065F46' },
    { skin: '#E8B58A', bg: '#7C2D12' },
    { skin: '#B87355', bg: '#4C1D95' },
    { skin: '#D4956A', bg: '#1E40AF' },
    { skin: '#C8895A', bg: '#374151' },
    { skin: '#E2A87A', bg: '#6B21A8' },
    { skin: '#BF8060', bg: '#0F766E' },
  ];
  const palette = palettes[Math.floor(rand() * palettes.length)];
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
    <defs>
      <radialGradient id="bg${seed}" cx="50%" cy="30%" r="70%">
        <stop offset="0%" style="stop-color:${palette.bg};stop-opacity:1"/>
        <stop offset="100%" style="stop-color:${palette.bg};stop-opacity:0.8"/>
      </radialGradient>
    </defs>
    <rect width="120" height="120" fill="url(#bg${seed})"/>
    <ellipse cx="60" cy="45" rx="22" ry="24" fill="${palette.skin}"/>
    <ellipse cx="60" cy="38" rx="18" ry="20" fill="${palette.skin}" opacity="0.6"/>
    <path d="M38 68 Q60 58 82 68 L88 120 Q60 130 32 120 Z" fill="${palette.skin}"/>
    <text x="60" y="55" text-anchor="middle" dominant-baseline="middle" font-family="Poppins,sans-serif" font-size="18" font-weight="700" fill="rgba(255,255,255,0.9)">${initials}</text>
    <ellipse cx="54" cy="43" rx="3" ry="3.5" fill="#2d1a0e" opacity="0.8"/>
    <ellipse cx="66" cy="43" rx="3" ry="3.5" fill="#2d1a0e" opacity="0.8"/>
    <path d="M54 52 Q60 56 66 52" stroke="#2d1a0e" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="0.7"/>
  </svg>`;
  return 'data:image/svg+xml;base64,' + btoa(svg);
}

const rawPersons = [
  { id: 'P001', name: 'Ahmed Raza Khan', ageNow: 16, shelterName: 'Edhi Foundation Shelter', location: 'Karachi, Sindh', contact: '+92-21-111-333-555', seed: 1001 },
  { id: 'P002', name: 'Fatima Noor', ageNow: 12, shelterName: 'Ansar Burney Welfare Trust', location: 'Lahore, Punjab', contact: '+92-42-3777-9900', seed: 1002 },
  { id: 'P003', name: 'Muhammad Usman', ageNow: 19, shelterName: 'Chippa Welfare Association', location: 'Hyderabad, Sindh', contact: '+92-22-278-1234', seed: 1003 },
  { id: 'P004', name: 'Zainab Malik', ageNow: 8, shelterName: 'Pakistan Bait ul Mal', location: 'Islamabad', contact: '+92-51-920-8000', seed: 1004 },
  { id: 'P005', name: 'Hassan Ali Mirza', ageNow: 22, shelterName: 'Saylani Welfare Trust', location: 'Karachi, Sindh', contact: '+92-21-111-729-526', seed: 1005 },
  { id: 'P006', name: 'Ayesha Bibi', ageNow: 14, shelterName: 'Dar ul Shafqat Orphanage', location: 'Faisalabad, Punjab', contact: '+92-41-872-3456', seed: 1006 },
  { id: 'P007', name: 'Bilal Hussain', ageNow: 17, shelterName: 'Imran Khan Foundation Shelter', location: 'Peshawar, KPK', contact: '+92-91-252-7890', seed: 1007 },
  { id: 'P008', name: 'Sara Iqbal', ageNow: 10, shelterName: 'Human Development Foundation', location: 'Rawalpindi, Punjab', contact: '+92-51-553-4567', seed: 1008 },
  { id: 'P009', name: 'Tariq Mehmood', ageNow: 25, shelterName: 'Chhipa Rescue Center', location: 'Multan, Punjab', contact: '+92-61-458-9012', seed: 1009 },
  { id: 'P010', name: 'Rukhsana Begum', ageNow: 35, shelterName: 'Women Shelter Karachi', location: 'Karachi, Sindh', contact: '+92-21-345-6789', seed: 1010 },
  { id: 'P011', name: 'Imran Shah', ageNow: 28, shelterName: 'Rescue 1122 Care Home', location: 'Lahore, Punjab', contact: '+92-42-112-2000', seed: 1011 },
  { id: 'P012', name: 'Nadia Perveen', ageNow: 21, shelterName: 'Aman Foundation', location: 'Karachi, Sindh', contact: '+92-21-111-262-6', seed: 1012 },
  { id: 'P013', name: 'Shahbaz Nawaz', ageNow: 13, shelterName: 'SOS Welfare Village', location: 'Lahore, Punjab', contact: '+92-42-597-1234', seed: 1013 },
  { id: 'P014', name: 'Kiran Sultana', ageNow: 16, shelterName: 'Dar ul Aman Shelter', location: 'Quetta, Balochistan', contact: '+92-81-282-0011', seed: 1014 },
  { id: 'P015', name: 'Adeel Farooq', ageNow: 30, shelterName: 'Edhi Foundation Shelter', location: 'Sukkur, Sindh', contact: '+92-71-562-4321', seed: 1015 },
  { id: 'P016', name: 'Mahnoor Aziz', ageNow: 9, shelterName: 'Pakistan Sweet Homes', location: 'Islamabad', contact: '+92-51-481-5000', seed: 1016 },
  { id: 'P017', name: 'Junaid Aslam', ageNow: 18, shelterName: 'Chippa Welfare Center', location: 'Hyderabad, Sindh', contact: '+92-22-278-9876', seed: 1017 },
  { id: 'P018', name: 'Hina Bashir', ageNow: 26, shelterName: 'Shaheed Zulfikar Foundation', location: 'Larkana, Sindh', contact: '+92-74-294-5678', seed: 1018 },
  { id: 'P019', name: 'Waseem Aktar', ageNow: 40, shelterName: 'Khidmat Foundation', location: 'Gujranwala, Punjab', contact: '+92-55-384-2345', seed: 1019 },
  { id: 'P020', name: 'Saba Rehman', ageNow: 11, shelterName: 'Al-Khidmat Welfare', location: 'Abbottabad, KPK', contact: '+92-99-231-0987', seed: 1020 },
  { id: 'P021', name: 'Rizwan Haider', ageNow: 23, shelterName: 'JDC Foundation', location: 'Karachi, Sindh', contact: '+92-21-343-2211', seed: 1021 },
  { id: 'P022', name: 'Amna Siddiqui', ageNow: 15, shelterName: 'Rutba Trust', location: 'Lahore, Punjab', contact: '+92-42-778-3456', seed: 1022 },
  { id: 'P023', name: 'Faisal Chaudhry', ageNow: 32, shelterName: 'Rescue 1122', location: 'Sialkot, Punjab', contact: '+92-52-452-9988', seed: 1023 },
  { id: 'P024', name: 'Razia Khatoon', ageNow: 45, shelterName: 'Dar ul Falah', location: 'Peshawar, KPK', contact: '+92-91-262-7654', seed: 1024 },
  { id: 'P025', name: 'Hamza Usman', ageNow: 20, shelterName: 'Social Welfare Department', location: 'Bahawalpur, Punjab', contact: '+92-62-288-6543', seed: 1025 },
  { id: 'P026', name: 'Asma Javed', ageNow: 7, shelterName: 'Child Protection Bureau', location: 'Lahore, Punjab', contact: '+92-42-999-2345', seed: 1026 },
  { id: 'P027', name: 'Kamran Bashir', ageNow: 27, shelterName: 'Aman Hospital Shelter', location: 'Karachi, Sindh', contact: '+92-21-678-4321', seed: 1027 },
  { id: 'P028', name: 'Shabana Noreen', ageNow: 38, shelterName: 'Welfare Society Pakistan', location: 'Rawalpindi, Punjab', contact: '+92-51-453-2100', seed: 1028 },
  { id: 'P029', name: 'Salman Qureshi', ageNow: 16, shelterName: 'Edhi Foundation Shelter', location: 'Nawabshah, Sindh', contact: '+92-244-362-5432', seed: 1029 },
  { id: 'P030', name: 'Muskan Fatima', ageNow: 12, shelterName: 'Insan Dost Foundation', location: 'Multan, Punjab', contact: '+92-61-511-3456', seed: 1030 },
  { id: 'P031', name: 'Danish Rauf', ageNow: 24, shelterName: 'Human Rights Commission', location: 'Islamabad', contact: '+92-51-920-4444', seed: 1031 },
  { id: 'P032', name: 'Huma Naseer', ageNow: 19, shelterName: 'PCSW Shelter Home', location: 'Lahore, Punjab', contact: '+92-42-921-8765', seed: 1032 },
  { id: 'P033', name: 'Babar Ali', ageNow: 34, shelterName: 'Chhipa Foundation', location: 'Karachi, Sindh', contact: '+92-21-456-7890', seed: 1033 },
  { id: 'P034', name: 'Nusrat Bibi', ageNow: 50, shelterName: 'Dar ul Sukoon', location: 'Lahore, Punjab', contact: '+92-42-784-5678', seed: 1034 },
  { id: 'P035', name: 'Zubair Ahmed', ageNow: 15, shelterName: 'Shaukat Khanum Foundation', location: 'Lahore, Punjab', contact: '+92-42-590-3456', seed: 1035 },
  { id: 'P036', name: 'Rabia Zahoor', ageNow: 22, shelterName: 'Al-Mustafa Welfare', location: 'Gujrat, Punjab', contact: '+92-53-356-7890', seed: 1036 },
  { id: 'P037', name: 'Khalid Mahmood', ageNow: 44, shelterName: 'Social Welfare Office', location: 'Quetta, Balochistan', contact: '+92-81-922-1234', seed: 1037 },
  { id: 'P038', name: 'Shirin Gul', ageNow: 13, shelterName: 'SPARC Pakistan', location: 'Peshawar, KPK', contact: '+92-91-384-5678', seed: 1038 },
  { id: 'P039', name: 'Naeem ur Rehman', ageNow: 29, shelterName: 'Muslim Hands Pakistan', location: 'Karachi, Sindh', contact: '+92-21-245-6789', seed: 1039 },
  { id: 'P040', name: 'Gulshan Kosar', ageNow: 18, shelterName: 'Women Welfare Center', location: 'Sukkur, Sindh', contact: '+92-71-562-3456', seed: 1040 },
];

export const foundPersons = rawPersons.map(p => ({
  ...p,
  photo: generateAvatar(p.name, p.seed),
  descriptor: generateDescriptor(p.seed),
}));

export const DEMO_TOP_MATCH_SEEDS = [1001, 1002, 1003];
