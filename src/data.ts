import { Service, ServiceCategory, Project, BlogPost } from "./types";

export const SERVICES: Service[] = [
  {
    id: "structured-cabling-networking",
    title: "Enterprise Networking & Fiber Solutions",
    category: ServiceCategory.IT_NETWORKING,
    shortDesc: "Structured cabling, business-grade Wi-Fi routers, high-speed fiber patching, and secure backup server closets.",
    longDesc: "A robust business counts on uninterrupted data channels. We design and install certified structured copper and modern fiber optic cabling setups. Our service ensures low-latency client-server interactions, multi-hop Wi-Fi networks with Zero-Handoff roaming, isolated guest access networks, and secure physical server installations designed for growing teams.",
    features: [
      "Category 6A / Cat7 structured copper layout & certification",
      "Singlemode & Multimode fiber optic splicing, termination & OTDR testing",
      "Seamless UniFi/Aruba corporate wireless deployments with dynamic floor map planning",
      "Industrial-grade firewall configurations, VPN nodes, and managed switch VLAN overlays",
      "Server Rack engineering, patch panels, clean UPS sizing, and active exhaust ventilation"
    ],
    specs: [
      "Fluke DSX-8000 validation testing reports for each drop",
      "UL-listed LSZH (Low Smoke Zero Halogen) fire-rated cabling standard",
      "Lifetime material performance standard with 3-year labor workmanship warranty"
    ],
    benefits: [
      "99.99% operational network uptime with robust active failovers",
      "Zero dead zones with professional heat-map based AP distribution",
      "Future-proof infrastructure ready for 10Gbps local throughput upgrades"
    ],
    ctaText: "Request Infrastructure Audit",
    iconName: "Network",
    marketSectors: ["Commercial", "Industrial"],
    estPriceRange: "₱15,000 - ₱250,000+ (Custom Scope)"
  },
  {
    id: "ai-cctv-surveillance",
    title: "IP Based Smart Motion Detection CCTV Systems",
    category: ServiceCategory.SECURITY_CCTV,
    shortDesc: "Smart multi-angle video networks with localized AI human detection, instant security alerts, and low-light visual rendering.",
    longDesc: "Move beyond passive retrospective recordings. Our smart CCTV integrations offer state-of-the-art smart analytics: tripwire detection, license plate identification, face index tracking, and automatic smart lighting triggers. We implement a local solid NVR frame backed up to resilient cloud infrastructure, giving you crisp visibility 24/7 on any mobile device.",
    features: [
      "Ultra HD 4K IP digital cameras with extreme low-light active color sensors",
      "Smart virtual perimeter boundaries with instant mobile push alarms",
      "Centralized monitoring station layouts with dual-screen control dashboards",
      "Hybrid storage arrays: RAID-backed local physical drives combined with offsite backups",
      "Automated license plate capture & white-list matching gates"
    ],
    specs: [
      "H.265+ stream compression saving up to 75% on local hard drives",
      "IK10 vandal-proof domes and IP67 weather-rated housings for tropical climates",
      "Secure encrypted stream tunnels preventing unauthorized external stream snooping"
    ],
    benefits: [
      "Reduce security response times from hours to real-time automated seconds",
      "Secure live streaming from anywhere in the world on secure apps",
      "Deter unauthorized individuals before physical entry occurs"
    ],
    ctaText: "Get Security Layout Quote",
    iconName: "ShieldAlert",
    marketSectors: ["Residential", "Commercial", "Industrial"],
    estPriceRange: "₱25,000 - ₱180,000+"
  },
  {
    id: "commercial-electrical",
    title: "Professional Electrical Design & Contracting",
    category: ServiceCategory.ELECTRICAL_ENG,
    shortDesc: "Elite commercial electrical distribution, load balancing, safety consulting, and standby power generators.",
    longDesc: "Powering modern structures requires adherence to professional code, optimal line protection, and precise load computations. From the primary utility transform tap to branch circuits, we manage end-to-end commercial electrical tasks: industrial control panels, thermal power scanning to prevent damage, energy-saving lighting retrofits, or diesel standby generator failover switches.",
    features: [
      "Complete electrical layout design prepared by Professional Electrical Engineers (PEE)",
      "Power sub-metering grids for mixed-use commercial and residential spaces",
      "Standby diesel generator commissioning with rapid Automatic Transfer Switches (ATS)",
      "High-accuracy thermal imaging audits of electrical panels to discover hot spots before loss",
      "Transformer bank layout, grounding system audits, and lightning suppressors"
    ],
    specs: [
      "All installations strictly comply with Philippine Electrical Code (PEC) standards",
      "NFPA 70E electrical safety compliant products and procedures",
      "Detailed AS-BUILT CAD layouts delivered upon project completion"
    ],
    benefits: [
      "Prevent costly fire hazards with proactive hot-spot monitoring",
      "Ensure steady operations with automatic failover backup power loops",
      "Lower monthly distribution utility charges through correct load balancing"
    ],
    ctaText: "Schedule Electrical Inspection",
    iconName: "Zap",
    marketSectors: ["Commercial", "Industrial"],
    estPriceRange: "₱30,000 - ₱500,000+ (Based on Electrical Load)"
  },
  {
    id: "solar-net-metering",
    title: "Solar PV Net-Metering Systems",
    category: ServiceCategory.SOLAR_POWER,
    shortDesc: "Grid-tied solar frameworks with utility net-metering integration that turns your roof into an asset.",
    longDesc: "Take control of rising energy tariffs. Our custom Solar PV grids let you generate green electricity on-site. We specialize in Grid-Tied installations with Net-Metering, which allows you to sell excess daily production back to the power utility (e.g., Meralco) for bill credits. We manage everything: roof stress calculation, wind-load framing, panel layout, and utility inspection coordination.",
    features: [
      "Premium Tier-1 Monocrystalline solar modules with 25-year performance warranty",
      "Smart grid-tie microinverters or central string inverters with panel-level tracking apps",
      "Heavy-duty aluminum structures engineered to withstand Category-5 typhoon winds",
      "Complete documentation support for local building permits and utility Net-Metering",
      "Hybrid lithium battery systems (LFP) for emergency storage backup during blackouts"
    ],
    specs: [
      "Module efficiency greater than 21.8% for hot climates",
      "Inverter conversion performance certified at >98.2% CEC",
      "Structure-to-roof dual waterproofing sealing to guarantee no leaks"
    ],
    benefits: [
      "Wipe out up to 70% of your current daylight utility electricity costs",
      "Earn credits on rest days when your premises are empty and active",
      "Increase the commercial value of real estate with modern green certificates"
    ],
    ctaText: "Get Free Rooftop Solar Estimate",
    iconName: "Sun",
    marketSectors: ["Residential", "Commercial"],
    estPriceRange: "₱120,000 - ₱650,000+"
  },
  {
    id: "commercial-hvac-hvac",
    title: "SME & Commercial HVAC Integration",
    category: ServiceCategory.HVAC_COOLING,
    shortDesc: "VRF/VRV central air conditioning design, ventilation grids, and cleanroom air systems.",
    longDesc: "Comfort is critical to productivity. We engineer energy-smart indoor climate experiences. Our teams manage multi-zone Variable Refrigerant Flow (VRF) equipment, air ducting arrays, fresh air exchange modules, and high-efficiency cassettes. We align systems to peak seasonal ambient temperatures to secure perfect cooling while minimizing utility consumption.",
    features: [
      "Multi-split & Variable Refrigerant Flow (VRF) unit sizing, piping, and testing",
      "Custom galvanized air duct layout, supply grills, and return ducts",
      "Positive/Negative pressure isolation ventilation for production cleanliness",
      "Preventive Maintenance Programs (PMP) comprising deep chemical washing and pressure logs",
      "Smart smart thermostat networks with schedule management"
    ],
    specs: [
      "Energy Star certified inverter configurations with high SEER rating (>18)",
      "Strict compliance with ASHRAE standards for ventilation and clean indoor air",
      "Certified eco-friendly R-410A and R-32 low-operating pressure refrigerants"
    ],
    benefits: [
      "Save up to 45% on air conditioner operational power compared to fixed-speed units",
      "Even temperature profiles across large workspaces with dynamic zone controls",
      "Dramatically cleaner workspace air reducing allergens and seasonal flu risks"
    ],
    ctaText: "Request HVAC Heat-Load Estimate",
    iconName: "Wind",
    marketSectors: ["Commercial", "Industrial"],
    estPriceRange: "₱45,000 - ₱800,000+"
  },
  {
    id: "smart-biometrics-access",
    title: "Access Control & Intelligent Automation",
    category: ServiceCategory.SMART_AUTOMATION,
    shortDesc: "Biometric security gates, card systems, automated gates, and touchless visitor tracking integrations.",
    longDesc: "Verify who is on your premises and when. We construct modular access control lines using facial scans, fingerprints, or secure RFID credentials. Connect your building's doors directly to cloud payroll software to log card activities natively. We also handle industrial gate motors and smart-sensor parking gates for hands-free secure access.",
    features: [
      "Anti-passback biometric readers with high-speed under-0.3s validation matching",
      "Magnetic physical locks, strike plates, secure egress override buttons, and glass-door fittings",
      "Cloud-linked dashboard databases for automatic employee attendance export compatibility",
      "Heavy-duty garage and building sliding/swing gate motors with secure wireless transmitters",
      "Intelligent visual visitor logging desks with automatic receipt scanning and badge print"
    ],
    specs: [
      "System integration utilizing universal Wiegand, OSDP protocols and IP connectivity",
      "Emergency fire alarm interface: automatically releases all secure locks to exit instantly in emergencies",
      "Lithium-ion standby battery backup providing 12 hours of operational uptime during blackout events"
    ],
    benefits: [
      "Prevent manual timesheet fraud with absolute biometric entry logging",
      "Mitigate danger by defining restricted access regions for select personnel only",
      "Automate heavy industrial gates to speed up delivery trucks and visitor flow"
    ],
    ctaText: "Get Access Control Solution",
    iconName: "UserCheck",
    marketSectors: ["Commercial", "Industrial"],
    estPriceRange: "₱18,000 - ₱120,000+"
  }
];

export const PROJECTS: Project[] = [
  {
    id: "bpo-center-setup",
    title: "150-Agent BPO Office Connectivity & Security Layout",
    category: ServiceCategory.IT_NETWORKING,
    client: "Acme Global BPO Services Group",
    location: "Ortigas Center, Pasig City, NCR",
    year: "2025",
    description: "Designed and implemented a resilient network setup and deep security architecture for a busy call center in NCR. The project required 3 miles of certified Cat6 structured copper cabling, dual fiber optic internet gateways with hot backup, integrated biometric entrance gates, and 18 smart AI-powered CCTV security cameras.",
    results: [
      "Successfully certified 280 reliable network drops using high-quality cable lines",
      "Delivered zero-packet-drop redundant internet connections with failover taking under 2 seconds during simulations",
      "Accelerated the client's automated payroll sync by integrating biometric reader databases directly with HR systems",
      "Prevented three unauthorized entrance attempts during the first month via perimeter tripwire analytics"
    ],
    galleryText: "High-density clean rack cable layouts in Ortigas Center office",
    stats: [
      { label: "Total Voice/Data Drops", value: "280 Certified" },
      { label: "Network Bandwidth Failover", value: "<2 Seconds" },
      { label: "CCTV Storage Archive", value: "45 Days HD" },
      { label: "Commissioning Duration", value: "12 Days" }
    ]
  },
  {
    id: "warehouse-electrical-cooling",
    title: "Logistics Hub Electrical Integration & VRF Cooling Layout",
    category: ServiceCategory.ELECTRICAL_ENG,
    client: "Express Logistics Philippines Inc.",
    location: "Cabuyao, Laguna, Region IV-A",
    year: "2025",
    description: "Managed the complete scale electrical engineering load planning, switchboard setup, standby backup power, and multi-zone climate control ducting for a large logistics warehouse in South Luzon. The project focused on high ceiling air circulation, preventive circuit thermal indexing, and safe operation under heavy forklift charging loads.",
    results: [
      "Completed main utility line balancing resulting in an 11% reduction in seasonal peak grid bills",
      "Programmed ATS panel and 350KVA diesel heavy backup generator systems to restore facility power in under 8 seconds",
      "Installed continuous heavy ventilation structures lowering interior temperature by 6.5°C without central air",
      "Conducted detailed thermal imaging on all electrical switchgear ensuring zero hot-spots prior to full operation"
    ],
    galleryText: "Commissioned diesel generator backup station and high-voltage panels in Laguna warehouse",
    stats: [
      { label: "Integrated Generator", value: "350 KVA Diesel" },
      { label: "Electrical Distribution Panel", value: "800 Amps" },
      { label: "Ducting Climate Control", value: "48 Tons VRF" },
      { label: "Energy Billing Savings", value: "11% Off" }
    ]
  },
  {
    id: "residential-green-solar",
    title: "High-End Residential 10kWp Solar & Hybrid Battery System",
    category: ServiceCategory.SOLAR_POWER,
    client: "The Castillo Estate",
    location: "Ayala Alabang Village, Muntinlupa City",
    year: "2026",
    description: "Designed a premium, highly aesthetic rooftop Solar PV system integrated with standard net-metering. The client wanted maximum daytime supply offsets, combined with an active backup power battery buffer to secure the home's automated systems, refrigerators, and security lines during local grid blackouts.",
    results: [
      "Successfully installed 10.4 kWp flat-mount monocrystalline modules with no visible exterior cables",
      "Approved Meralco Net-Metering solar connection, turning surplus daytime production into direct financial credits",
      "Offsets an average of 1,180 kWh of grid energy per month, saving approx. ₱14,500/month",
      "Preprogrammed emergency LFP solar battery backup systems to supply core circuits automatically"
    ],
    galleryText: "Flat-laid premium dark solar panels on structural metal frame in Alabang",
    stats: [
      { label: "Solar Array Output", value: "10.4 kWp Peak" },
      { label: "Emergency Battery Buffer", value: "15 kWh LFP" },
      { label: "Monthly Electricity Saved", value: "₱14,500 Avg." },
      { label: "Carbon Offset Equivalent", value: "8.4 Tons/Yr" }
    ]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "net-metering-philippines-guide",
    title: "Complete Guide to Meralco Net-Metering: How to Sell Solar Power Back to the Grid",
    excerpt: "Understand how residential & commercial solar owners in the Philippines use Net-Metering to turn excess daylight energy into direct utility credits.",
    category: "Solar Energy Solutions",
    date: "May 10, 2026",
    readTime: "6 min read",
    author: "Engr. J. Castillo, Senior Power Engineer",
    content: "If you are contemplating solar PV systems for your Philippine home or business, understanding Net-Metering is key to maximizing your financial return. Net-Metering is an official energy program under the Renewable Energy Act that permits utility customers (like Meralco) to connect grid-tied solar generators to the distribution grid. During peak sunlight hours, your solar array often generates more electricity than your structure requires. Under Net-Metering, this surplus energy flow is exported directly back to the grid. In return, your utility provider issues billing credits that offset your evening power bills. This article details the structural applications, technical engineering tests (such as anti-islanding inverter certifications), safety compliance checks, and step-by-step paperwork support we offer to successfully secure your net-meter agreement."
  },
  {
    id: "structured-cabling-vs-organic",
    title: "The Visible Cost of Unstructured Cabling in Office Design",
    excerpt: "Is your business losing revenue to slow connections? Discover how poor network layouts trigger packets loss, server fatigue, and downtime.",
    category: "IT & Infrastructure",
    date: "April 18, 2026",
    readTime: "4 min read",
    author: "Alvin Torres, Lead Systems Architect",
    content: "We have all witnessed the 'spaghetti bowl' of blue cables trailing from an server rack in a closet. While it often begins as 'just one quick drop,' unstructured network cables quickly lead to serious technical vulnerabilities. First, crowded cables block cooling, choking active network hardware and causing pre-mature CPU throttle. Second, without proper labeling and mapping, troubleshooting a single dead desktop outlet takes hours of searching instead of seconds. In our testing, CAT6 cable runs laid parallel to magnetic power lines without shielding suffered up to an 18% packet drop rate under peak loads. This article discusses why professional cable management, structured patch rooms, and fluke testing pay for themselves in reduced support tickets."
  },
  {
    id: "preventive-maintenance-hvac-commercial",
    title: "Preventive HVAC Maintenance: Protecting Equipment and Reducing Energy Spikes",
    excerpt: "Dirty filters and low refrigerant flow put high strain on compressors. Learn how scheduled tune-ups extend cooling lifespans.",
    category: "HVAC & Climate",
    date: "March 22, 2026",
    readTime: "5 min read",
    author: "Engr. R. Santos, Master Mechanic",
    content: "For small-and-medium business premises, air cooling is not optional—it is a critical driver of employee comfort and electronic life. Operating an unmaintained central VRF system is equivalent to driving your vehicle without ever changing the motor oil. Dirt accumulation on outdoor condenser plates blocks heat transfer, requiring compressors to draw up to 30% more current to maintain target indoor climates. Over time, high operations temperatures degrade terminal insulation, culminating in expensive system failures. We cover standard proactive protocols: cooling system chemical rinses, checking line refrigeration pressure, and testing smart electronic thermostats."
  }
];

export const TRUST_SIGNALS = {
  yearsExperience: "8+",
  projectsCompleted: "150+",
  activeEngineers: "12",
  clientSatisfaction: "99%",
  accreditations: [
    "Philippine Contractors Accreditation Board (PCAB) Registered",
    "Professional Electrical Engineers (PEE) & Registered Electrical Engineers (REE) Staffed",
    "BICSI Certified Network Designers",
    "Department of Energy (DOE) Compliant Solar Engineering Staff"
  ],
  testimonials: [
    {
      quote: "Casteq IT & Engineering turned our new office setup into an integrated modern workspace. The structured cabling fluke reports gave us peace of mind, and the AI CCTV alerts are incredibly responsive.",
      author: "Maria de Leon",
      role: "Operations Manager, Apex BPO Manila",
      avatarBg: "bg-teal-600"
    },
    {
      quote: "We installed a 10.4kWp Solar Grid with Casteq IT & Engineering. Our utility bills scaled down dramatically. They handled all local net-meter approvals smoothly. Professional engineering indeed.",
      author: "Julian Castillo",
      role: "Homeowner, Ayala Alabang Estate",
      avatarBg: "bg-blue-600"
    },
    {
      quote: "Our cold-room operations require backup power within 10 seconds. Casteq IT & Engineering designed the distribution panel and standby system. Their routine thermal scans saved us from a serious electrical malfunction.",
      author: "Nestor Roxas",
      role: "Facilities Director, Fresh Logistics Cabuyao",
      avatarBg: "bg-amber-600"
    }
  ]
};
