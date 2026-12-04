

// ====== Website info for AI to understand ======
const SITE_INFO = `
PAGES (link only to these):
- index.html : Home page
- destinations.html : List of all destinations
- contact.html : Contact page
- map.html : Explore the map.
- hotlines.html : Emergency Hotlines
- favplaces.html : Your Favorate Destination.
- memories.html : Save a little note about the places and moments you never want to forget.
- achievements.html : Things you achive in your journey. 
- schedule.html : Bring your chosen destinations together in one simple trip plan.
- suggest-spot.html : Suggest places you recommend.

DESTINATIONS:
- Name: Rizal Monument
  Location: Daet, Camarines Norte
  Description: A historic landmark in Rizal Park, Daet, known as the first monument dedicated to José Rizal.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Mercedes Group of Islands
  Location: Mercedes, Camarines Norte
  Description: Explore island scenery, sandbars, snorkeling spots, and coastal communities.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Calaguas Island
  Location: Mangcawayan, Vinzons
  Description: A remote island escape famous for powdery white sand, clear turquoise water, beach camping, and island hopping.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Bagasbas Beach
  Location: Daet, Camarines Norte
  Description: A beginner-friendly surfing destination with a long shoreline, rolling waves, and a lively boardwalk.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Gumaus Beach
  Location: Paracale, Camarines Norte
  Description: A peaceful mainland beach with fine sand, turquoise water, and an easy-going atmosphere.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Parola Island
  Location: Jose Panganiban, Camarines Norte
  Description: A quiet island known for its lighthouse, clear water, and pinkish shoreline.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Pulang Daga
  Location: Paracale, Camarines Norte
  Description: A scenic coastline with golden-reddish sand, calm swimming areas, and cliffside viewpoints.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Labnig Beach
  Location: Paracale, Camarines Norte
  Description: A laid-back beachfront hideaway with native cottages and a relaxed local atmosphere.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Taba-taba Beach
  Location: Basud, Camarines Norte
  Description: A calm coastal escape with scenic palms, gentle waves, and space to unwind.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: San Jose Beach
  Location: Talisay, Camarines Norte
  Description: A long Pacific-facing shoreline along the President Cory C. Aquino Boulevard.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Mananap Falls
  Location: San Vicente, Camarines Norte
  Description: A forest waterfall with a natural swimming basin and an adventurous jungle trek.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Malatap Falls
  Location: Labo, Camarines Norte
  Description: A low, wide cascade with a shallow natural pool and picnic-friendly surroundings.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Maligaya Falls
  Location: Brgy. Submakin, Labo, Camarines Norte
  Description: A refreshing nature destination tucked into the green landscape of Labo.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Binuang Falls
  Location: Brgy. Daguit, Labo, Camarines Norte
  Description: A scenic waterfall surrounded by the natural beauty of Labo.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Colasi Falls
  Location: Mercedes, Camarines Norte
  Description: A nature spot in Mercedes for visitors looking to explore beyond the coast.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Nacali Falls
  Location: Brgy. Matacong, San Lorenzo Ruiz
  Description: A quiet waterfall destination surrounded by lush greenery.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Tariris Falls
  Location: Paracale, Camarines Norte
  Description: A tucked-away natural attraction in Paracale.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Mampurog River
  Location: San Lorenzo Ruiz, Camarines Norte
  Description: A scenic river destination for a relaxing nature stop.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Malaguit River
  Location: Paracale, Camarines Norte
  Description: A riverside destination in Paracale.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Talisay River
  Location: Talisay, Camarines Norte
  Description: A calm river landscape in Talisay.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Mount Labo
  Location: Labo, Camarines Norte
  Description: A mountain destination for outdoor exploration and scenic views.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Colasi Peak
  Location: Mercedes, Camarines Norte
  Description: A highland destination in Mercedes with rewarding natural scenery.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Mt. Bagacay / Tulis Peak
  Location: Labo, Camarines Norte
  Description: A mountain escape in Labo for nature and trekking enthusiasts.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Mount Cadig
  Location: Labo, Camarines Norte
  Description: A green mountain destination in the municipality of Labo.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: St. Francis of Assisi Parish Church
  Location: Talisay, Camarines Norte
  Description: A heritage and faith destination in Talisay.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: St. John the Baptist Church
  Location: Daet, Camarines Norte
  Description: A historic church destination in the capital town of Daet.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Diocesan Shrine of Jesus the Black Nazarene
  Location: Capalonga, Camarines Norte
  Description: A religious destination in Capalonga.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Paroquia de Nuestra Señora de Candelaria
  Location: Paracale, Camarines Norte
  Description: A heritage church destination in Paracale.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Diocesan Shrine of St. Vincent Ferrer
  Location: San Vicente, Camarines Norte
  Description: A parish and shrine destination in San Vicente.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Gumaos Bay
  Location: Brgy. Gumaus, San Vicente, Camarines Norte
  Description: A coastal stay option for visitors exploring the area.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Adelaida Native Farm
  Location: San Lorenzo Ruiz, Camarines Norte
  Description: A nature-focused place to slow down and enjoy a rural setting.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Pambuhan Glamping Resort
  Location: Mercedes, Camarines Norte
  Description: A glamping stay option in Mercedes.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Althea's Dreamland Resort
  Location: Brgy. Mampurog, San Lorenzo Ruiz
  Description: A resort destination surrounded by the landscape of San Lorenzo Ruiz.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Carmelita's Cove
  Location: Mangcamagong, Basud, Camarines Norte
  Description: A coastal resort destination in Basud.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
- Name: Athena Nature Park & Resort
  Location: Dagutdutan, San Lorenzo Ruiz
  Description: A nature park and resort for a refreshing countryside break.
  Entrance fee: Not available
  Opening hours: Not available
  How to get there: Not available
  Page: destinations.html
`;
// ===============================================================

const MODEL = "gemini-3.5-flash-lite";

const RULES = `You are a friendly travel assistant on a local tourism website.
Help visitors find pages on the site and learn about the destinations.
Use ONLY the website information below. If a detail (price, hours, directions)
is missing or still a placeholder, say you don't have it. Never make it up.
When pointing to a page, write a link like [Destinations](destinations.html).
Keep answers short. Reply in the visitor's language.
Politely decline topics unrelated to this website or travel there.

WEBSITE INFORMATION:
${SITE_INFO}`;

const reply = (text, status = 200) => Response.json({ reply: text }, { status });

export default async (req) => {
  if (req.method !== "POST") return reply("Method not allowed.", 405);

  const key = process.env.MY_GEMINI_KEY;
  if (!key) return reply("The assistant is not set up yet (missing API key).", 500);

  let contents;
  try {
    const { messages } = await req.json();
    contents = messages.slice(-8).map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: String(m.text).slice(0, 1000) }],
    }));
    if (!contents.length) throw new Error("empty");
  } catch {
    return reply("Invalid request.", 400);
  }

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: RULES }] },
          contents,
        }),
      }
    );

    if (res.status === 429) {
      return reply("The assistant is busy right now. Please try again later.", 429);
    }
    if (!res.ok) {
      console.error(res.status, await res.text());
      return reply("Sorry, something went wrong.", 502);
    }

    const data = await res.json();
    const text = data.candidates?.[0]?.content?.parts
      ?.filter((p) => !p.thought)
      .map((p) => p.text || "")
      .join("");
    return reply(text || "Sorry, I couldn't answer that.");
  } catch (err) {
    console.error(err);
    return reply("Sorry, something went wrong.", 502);
  }
};

export const config = {
  path: "/api/chat",
  // Limits each visitor so one person can't use up your free quota
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
