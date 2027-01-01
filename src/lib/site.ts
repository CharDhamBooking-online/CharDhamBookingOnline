export const business = {
  name: "Chardham Booking Online",
  parent: "VacationHolidays",
  phone: "+91-8077064895",
  phoneHref: "tel:+918077064895",
  email: "support@chardhambookingonline.com",
  address:
    "Shop No. 3, Near Daksh Balaji Hospital, Kankhal, Haridwar, Uttarakhand – 249408, India.",
  whatsappHref:
    "https://wa.me/918077064895?text=Hello%2C%20I%27d%20like%20help%20planning%20a%20Chardham%20Yatra.",
} as const;

export const yatraCategoryIds = [
  "chardham-yatra",
  "teen-dham-yatra",
  "do-dham-yatra",
  "ek-dham-yatra",
] as const;

export const yatraCategories = [
  {
    id: yatraCategoryIds[0],
    title: "Chardham Yatra",
    shortTitle: "Chardham",
    description:
      "Explore all four shrines: Yamunotri, Gangotri, Kedarnath and Badrinath.",
    dhamSlugs: ["yamunotri", "gangotri", "kedarnath", "badrinath"],
    priceLabel: "Official rates by departure",
  },
  {
    id: yatraCategoryIds[1],
    title: "Teen Dham Yatra",
    shortTitle: "Teen Dham",
    description:
      "A three-dham route through Gangotri, Kedarnath and Badrinath.",
    dhamSlugs: ["gangotri", "kedarnath", "badrinath"],
    priceLabel: "Contact for Quote",
  },
  {
    id: yatraCategoryIds[2],
    title: "Do Dham Yatra",
    shortTitle: "Do Dham",
    description:
      "Plan a pilgrimage to Kedarnath and Badrinath.",
    dhamSlugs: ["kedarnath", "badrinath"],
    priceLabel: "Official rates by departure",
  },
  {
    id: yatraCategoryIds[3],
    title: "Ek Dham Yatra",
    shortTitle: "Ek Dham",
    description:
      "Choose either Kedarnath or Badrinath for a single-dham journey.",
    dhamSlugs: ["kedarnath", "badrinath"],
    priceLabel: "Official Badrinath & Kedarnath rates",
  },
] as const;

export type YatraMode = "road" | "air";

export const getYatraCategory = (categoryId: string) =>
  yatraCategories.find((category) => category.id === categoryId);

export const getYatraPath = (mode: YatraMode, categoryId: string) =>
  `/chardham-by-${mode}/${categoryId}`;

export const getYatraSectionPath = (mode: YatraMode, categoryId: string) =>
  `/chardham-by-${mode}#package-${categoryId}`;

export const yatraNavigation = [
  {
    label: "Chardham by Road",
    href: "/chardham-by-road",
    options: yatraCategories.map(({ id, title }) => ({
      id,
      label: title,
      href: getYatraSectionPath("road", id),
    })),
  },
  {
    label: "Chardham by Air",
    href: "/chardham-by-air",
    options: yatraCategories.map(({ id, title }) => ({
      id,
      label: title,
      href: getYatraSectionPath("air", id),
    })),
  },
] as const;

export const navigation = [
  { label: "Travel Guide", href: "/travel-guide" },
  { label: "Our Hotels", href: "/hotels" },
  { label: "Our Transport", href: "/transport" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact", href: "/contact" },
] as const;

export const dhams = [
  {
    slug: "yamunotri",
    name: "Yamunotri",
    location: "Uttarkashi district, Uttarakhand",
    description:
      "A sacred Himalayan shrine associated with the Yamuna River and the Chardham pilgrimage. Check current access and route guidance before travel.",
    image: "/images/dhams/yamunotri.jpg",
    photoCredit: {
      author: "Mayank.choudha",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Yamunotri_Temple.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  },
  {
    slug: "gangotri",
    name: "Gangotri",
    location: "Uttarkashi district, Uttarakhand",
    description:
      "A revered pilgrimage site associated with the Ganga in Uttarkashi district. Local conditions and seasonal access can change.",
    image: "/images/dhams/gangotri.jpg",
    photoCredit: {
      author: "Sanjeev travelgrapher",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Gangotri_Ganga_Temple.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  },
  {
    slug: "kedarnath",
    name: "Kedarnath",
    location: "Rudraprayag district, Uttarakhand",
    description:
      "A sacred Shiva temple in the Garhwal Himalaya. Plan for changing weather, altitude and official travel advisories.",
    image: "/images/dhams/kedarnath.jpg",
    photoCredit: {
      author: "Shivam Kumar 766",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Kedarnath_Temple_in_Rainy_season.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  },
  {
    slug: "badrinath",
    name: "Badrinath",
    location: "Chamoli district, Uttarakhand",
    description:
      "A pilgrimage town in Chamoli district, on the Alaknanda River. Verify current opening information and road conditions before departure.",
    image: "/images/dhams/badrinath.jpg",
    photoCredit: {
      author: "Shikharsaxena1618",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Sri_Badrinath_at_night.jpg",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    },
  },
] as const;

export const homeHeroSlides = [
  {
    kicker: "KEDARNATH · GARHWAL HIMALAYA",
    title: "Begin your divine journey",
    emphasizedTitle: "with a little more ease.",
    description:
      "Thoughtful travel planning for your Chardham Yatra—built around your group, your pace and the latest travel guidance.",
    image: dhams[2].image,
    imageAlt: "Kedarnath Temple beneath snow-covered Himalayan peaks",
    photoCredit: dhams[2].photoCredit,
  },
  {
    kicker: "BADRINATH · CHAMOLI",
    title: "Follow the sacred path",
    emphasizedTitle: "to Badrinath.",
    description:
      "Explore the mountain setting of one of Uttarakhand’s four sacred shrines with a thoughtful travel plan.",
    image: dhams[3].image,
    imageAlt: "Badrinath Temple illuminated against the night sky",
    photoCredit: dhams[3].photoCredit,
  },
  {
    kicker: "MUSSOORIE · UTTARAKHAND",
    title: "Let the hills",
    emphasizedTitle: "set a gentler pace.",
    description:
      "Explore Uttarakhand’s mountain towns and landscapes, with a journey shaped around what matters to you.",
    image: "/images/home-carousel/mussoorie.jpg",
    imageAlt: "Pine trees overlooking the Himalayan ranges from Mussoorie",
    photoCredit: {
      author: "आर्या जोशी",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Mussoorie_Hill_Station.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  },
  {
    kicker: "GANGOTRI · UTTARAKHAND",
    title: "Make room for",
    emphasizedTitle: "the moments that matter.",
    description:
      "From sacred shrines to the mountain roads between them, start with clear information and a thoughtful plan.",
    image: dhams[1].image,
    imageAlt: "Gangotri Temple beside the forested Himalayan mountains",
    photoCredit: dhams[1].photoCredit,
  },
] as const;

export const yatraDates = dhams.map(({ slug, name }) => ({
  slug,
  name,
  opening2027: "Dates to be announced",
}));

export const yatraPriceNotice = "Updated package rates coming soon";

export const roadVehicles = [
  {
    title: "Chardham Yatra by Dzire / Car",
    description:
      "Dzire and car photos supplied for this fleet. The actual vehicle and availability must be confirmed for your dates.",
    image: "/images/transport/dzire-1.jpeg",
    images: [
      "/images/transport/dzire-1.jpeg",
      "/images/transport/dzire-2.jpeg",
      "/images/transport/dzire-3.jpeg",
      "/images/transport/dzire-4.jpeg",
      "/images/transport/dzire-5.jpeg",
      "/images/transport/dzire-6.jpeg",
    ],
    alt: "Dzire supplied for Chardham Yatra",
  },
  {
    title: "Chardham Yatra by Innova / SUV",
    description:
      "Innova/SUV photos supplied for this fleet. The assigned vehicle and travel terms are confirmed after enquiry.",
    image: "/images/transport/suv-1-optimized.webp",
    images: [
      "/images/transport/suv-1-optimized.webp",
      "/images/transport/suv-2-optimized.webp",
      "/images/transport/suv-3-optimized.webp",
    ],
    alt: "Innova or SUV supplied for Chardham Yatra",
  },
  {
    title: "Chardham Yatra by Traveller / Bus",
    description:
      "Tempo Traveller photos supplied for this fleet. Seating, vehicle type and availability depend on your group and dates.",
    image: "/images/transport/traveller-1.jpe",
    images: [
      "/images/transport/traveller-1.jpe",
      "/images/transport/traveller-2.jpe",
      "/images/transport/traveller-3.jpe",
    ],
    alt: "Tempo Traveller supplied for Chardham Yatra",
  },
] as const;

export const helicopterOption = {
  title: "Chardham Yatra by Helicopter",
  description:
    "Enquire about helicopter-based travel planning. Operator, route, schedule, fares and availability must be confirmed directly before travel.",
  image: "/images/dhams/tour-helicopter.jpg",
  alt: "Helicopter in a Himalayan mountain landscape",
} as const;

export const accommodationOverview = [
  {
    title: "Accommodation",
    description:
      "The supplied package documents list hotel names by destination and category. See the directory for source-listed properties; the final property, room and availability must be confirmed for your dates.",
    status: "Source-listed properties · subject to availability",
  },
  {
    title: "Food & meal plans",
    description:
      "The Badrinath 04 Nights / 05 Days Delhi package includes daily breakfast and dinner on MAP basis. Meal plans for other itineraries must be confirmed in the package quotation.",
    status: "Meal plan is package-specific",
  },
] as const;

export const packages = [
  {
    title: "Chardham by Road",
    description:
      "Plan a road journey covering the four dhams with a travel coordinator. Dates, itinerary and inclusions are confirmed only after enquiry.",
    href: "/chardham-by-road",
    image:
      "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=85",
    tag: "Road journey",
  },
  {
    title: "Chardham by Air",
    description:
      "Ask about helicopter-based travel planning. Services, provider details, dates and availability must be verified before booking.",
    href: "/chardham-by-air",
    image:
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=85",
    tag: "Helicopter enquiries",
  },
] as const;

export const contactMapHref =
  "https://www.google.com/maps/search/?api=1&query=Shop%20No.%203%2C%20Near%20Daksh%20Balaji%20Hospital%2C%20Kankhal%2C%20Haridwar%2C%20Uttarakhand%20249408";
