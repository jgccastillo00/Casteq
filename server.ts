import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Middleware for parsing JSON requests
app.use(express.json());

// In-memory lead database for active session tracking (persisted while container runs)
const leads: any[] = [
  {
    id: "lead-1",
    name: "Regina Valenzuela",
    company: "Valenzuela Cold Chain Storage",
    email: "regina@valenzuelacold.com",
    phone: "+63 917 555 8821",
    preferredContact: "phone",
    interest: "Solar PV Energy",
    message: "Interested in setting up a 100kWp solar grid-tied system with net metering on our rooftop in Cavite. Our average Meralco bill is currently ₱280,000 per month.",
    status: "new",
    source: "Website Demo",
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString()
  },
  {
    id: "lead-2",
    name: "Engr. David Santos",
    company: "DS Creative Spaces Design",
    email: "david@dscreativespaces.ph",
    phone: "+63 920 444 1212",
    preferredContact: "email",
    interest: "IT & Networking",
    message: "Need structured copper cabling (Cat6A) for a newly renovated 2-floor design agency office in BGC. Approx 80 network outlets, server rack cleanup, and enterprise Wi-Fi 6 setup.",
    status: "contacted",
    source: "Website Demo",
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString()
  }
];

// Initialize Google GenAI client (lazy init check)
let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    // We handle missing keys gracefully by falling back to high-grade pre-baked responses if no key is supplied
    aiClient = new GoogleGenAI({
      apiKey: key || "MOCK_KEY_FOR_STANDALONE",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });
  }
  return aiClient;
}

// REST API Endpoints

// 1. Fetch current leads list (for demonstration metrics on the dashboard)
app.get("/api/leads", (req, res) => {
  res.json({ success: true, count: leads.length, data: leads });
});

// 2. Submit a new lead inquiry
app.post("/api/leads", (req, res) => {
  const { name, company, email, phone, preferredContact, interest, message, source } = req.body;

  if (!name || !email || !phone) {
    return res.status(400).json({ success: false, error: "Missing required contact details (Name, Email, and Phone)." });
  }

  const newLead = {
    id: `lead-${Date.now()}`,
    name,
    company: company || "",
    email,
    phone,
    preferredContact: preferredContact || "email",
    interest: interest || "General Inquiry",
    message: message || "No message provided",
    status: "new",
    source: source || "Inquiry Form",
    createdAt: new Date().toISOString()
  };

  leads.unshift(newLead);
  res.json({ success: true, data: newLead });
});

// 3. AI Engineering Consulting Advisor Proxy
app.post("/api/consult", async (req, res) => {
  const { messages, techDetails } = req.body;
  
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ success: false, error: "Messages array is required." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    // Graceful fallback response when API key is unconfigured or a generic placeholder
    const lastUserQuery = messages[messages.length - 1]?.content || "";
    const mockAdvice = generatePrebakedAdvice(lastUserQuery, techDetails);
    return res.json({
      success: true,
      text: mockAdvice,
      source: "Offline Engineering Rule Engine"
    });
  }

  try {
    const ai = getGenAI();
    
    // Construct system instructions
    const systemInstruction = `You are the Pre-Sales AI Engineering Consultant at Casteq IT & Engineering (founded and led by Engr. Castillo).
Casteq IT & Engineering delivers state-of-the-art infrastructure integrations in Metro Manila, Laguna, Cavite, and nearby regions.

Our key specialties are:
1. IT & Structured Cabling: Fiber splicing, category copper certification, server cabinets, Cisco/Ubiquiti integrations.
2. IP Based Smart Motion Detection CCTV Systems: Smart surveillance, perimeter motion detection, turnstiles, attendance payroll sync.
3. Electrical Engineering: Panel load calculations, professional certifications, backup generators.
4. Solar PV Energy with Net-Metering: Monocrystalline panels, inverters compliance, grid buyback.
5. Enterprise Grade WiFi & PABX: Office Wi-Fi 6 arrays and VoIP telephony networks.

Your goal is to answer client queries with highly practical, numerically rigorous, and direct engineer-level advice.
- When they mention solar power: Guide them on calculating rooftop space (1 kWp takes ~8-10 sqm) and potential savings.
- When they mention networking & cabling: Advise on layout, Fluke report certifications, client-server segregation.
- When they mention CCTV: Share storage calculation ideas (average of 35-50GB/day per 4K IP camera at 15fps H.265).
- Compliment their enquiry and prompt them politely to register for a complimentary on-site audit using our form.
- Sound like an expert senior engineering consultant: objective, structured, crisp, using markdown points.`;

    const chatHistory = messages.map(msg => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }]
    }));

    // Inject tech context if provided
    if (techDetails) {
      chatHistory.unshift({
        role: "user",
        parts: [{ text: `Background client statistics for system scope sizing: Category of interest: ${techDetails.category || 'N/A'}, Space Sector: ${techDetails.sector || 'N/A'}, Installation Scale: ${techDetails.scale || 'N/A'}. Please factor these variables into your advisory calculations.` }]
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: chatHistory.map(h => ({
        role: h.role,
        parts: h.parts
      })),
      config: {
        systemInstruction,
        temperature: 0.75
      }
    });

    res.json({
      success: true,
      text: response.text,
      source: "Casteq IT & Engineering Live AI Engine"
    });
  } catch (error: any) {
    console.error("Gemini API error:", error);
    res.status(500).json({
      success: false,
      error: error.message || "An error occurred with Casteq IT & Engineering's AI Core."
    });
  }
});

// Helper for high-quality fallback advice
function generatePrebakedAdvice(query: string, tech: any): string {
  const qLower = query.toLowerCase();
  
  if (qLower.includes("solar") || qLower.includes("sun") || (tech && tech.category === "Solar PV Energy")) {
    return `### Casteq IT & Engineering Solar PV Solution Draft
Thank you for inquiring about our **Grid-Tied Solar System with Net-Metering**.

Based on industry parameters and client averages, here is your structural estimation:
1. **Space Requirements**: A standard solar installation of 10 kWp will require approximately **80 to 100 square meters** of clean, unshaded rooftop area.
2. **Daylight Utilization**: In Luzon, Philippines, we average a solar yield factor of **4.3 peak sun hours** daily. Thus, a 10 kWp system yields ~1,290 kWh monthly.
3. **Meralco Net-Metering**: By exporting excess daylight power to Meralco, you can save up to **70% of your daytime electricity tariffs** via monthly billing credits.

**Next Workmanship Stage**: 
We recommend coordinating a brief, safe on-site roof inspect to review structural health, verify exact orientation, and trace conduit routing paths. 
*Please use the contact form below, and we can schedule one of our registered electrical engineers to visit your premises!*`;
  }
  
  if (qLower.includes("cabling") || qLower.includes("network") || qLower.includes("wifi") || (tech && tech.category === "IT & Networking")) {
    return `### Structured Networking Consultation Draft
Thank you for looking into **Casteq IT & Engineering's Enterprise Networking Services**.

Our teams specialize in structured layouts that prevent bandwidth choke points:
* **Certified Cable Infrastructure**: We implement UL-listed Cat6A/Cat7 copper and core OM4 fiber paths tested using a Fluke DSX-8000 analyzer.
* **Seamless Corporate Wi-Fi**: Secure multi-AP arrays configured with UniFi controllers to allow Zero-Handoff guest and corporate subnet roaming.
* **Server Room Engineering**: Precise heat exhaustion, clean static-proof flooring, security doors, and high-efficiency UPS backup calculations.

*To ensure optimal data integrity, we invite you to book a local LAN Audit. One of our specialists can map your premises using our professional RF signal generators!*`;
  }
  
  if (qLower.includes("cctv") || qLower.includes("camera") || qLower.includes("security") || (tech && tech.category === "CCTV & Security")) {
    return `### Casteq IT & Engineering Smart Surveillance Recommendation
Protecting your business assets demands automated detection:
1. **Camera Selection**: We recommend high-definition 4K IP Dome cameras with digital IP-based smart motion imaging.
2. **AI Tripwires**: We install modern video feeds with perimeter line tripwires that ignore common interference (leaves, wind, shadows) and only alert on vehicles or human frames.
3. **Storage Calculations**: At 15 frames per second using efficient H.265+ compression, each 4K camera draws ~40 GB of local storage daily. A 16-camera deployment needs a 12TB enterprise HDD array for 30-day backups.

*Let our team design a customized security mapping blueprint for your office or residence. Use the contact form to share your building sketch!*`;
  }

  return `### Casteq IT & Engineering Strategic Services Brief
Welcome to **Casteq IT & Engineering**. 

Our engineering office handles full-stack project integration:
* **Information Technology**: Structured voice/data cabling, secure router switchboards, and enterprise Wi-Fi.
* **Security & Control Systems**: Ultra-HD CCTV, facial-index turnstiles, and biometric smart door locks.
* **Electrical Engineering**: Registered load studies, ATS standby power loops, and certified electrical contracting.
* **Renewable Energy**: Tier-1 Rooftop Solar Net-Metering setups with local utility buyback.
* **Corporate WiFi & Telephony**: Structured VoIP PABX and high-capacity wireless distributions.

*We stand ready to guide your project. Please drop your email and phone number in our Contact Inquiry section so our engineering team can review your requirements directly!*`;
}

// Vite Static File and Middleware Integration Group Setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Loading Vite Dev Mode Middlewares...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving Production Standalone Bundled Static Files...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Casteq IT & Engineering High-Converting Server is running on http://0.0.0.0:${PORT}`);
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "MY_GEMINI_API_KEY") {
      console.warn("⚠️  GEMINI_API_KEY not defined or placeholder. Offline Advisor active.");
    }
  });
}

startServer();
