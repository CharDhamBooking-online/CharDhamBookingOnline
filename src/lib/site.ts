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

export const navigation = [
  { label: "Chardham by Road", href: "/chardham-by-road" },
  { label: "Chardham by Air", href: "/chardham-by-air" },
  { label: "All Dhams", href: "/dhams" },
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
      "A Himalayan pilgrimage destination associated with the source region of the Yamuna. Check current access and route guidance before travel.",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=85",
  },
  {
    slug: "gangotri",
    name: "Gangotri",
    location: "Uttarkashi district, Uttarakhand",
    description:
      "A revered pilgrimage town in the Garhwal Himalaya. Local conditions and seasonal access can change.",
    image:
      "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=85",
  },
  {
    slug: "kedarnath",
    name: "Kedarnath",
    location: "Rudraprayag district, Uttarakhand",
    description:
      "A high-altitude Himalayan pilgrimage destination. Plan for changing weather, altitude and official travel advisories.",
    image:
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=85",
  },
  {
    slug: "badrinath",
    name: "Badrinath",
    location: "Chamoli district, Uttarakhand",
    description:
      "A Himalayan pilgrimage town in Uttarakhand. Verify current opening information and road conditions before departure.",
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=85",
  },
] as const;

export const packages = [
  {
    title: "Chardham by Road",
    description:
      "Plan a road journey covering the four dhams with a travel coordinator. Dates, itinerary and inclusions are confirmed only after enquiry.",
    href: "/chardham-by-road",
    image: dhams[1].image,
    tag: "Road journey",
  },
  {
    title: "Chardham by Air",
    description:
      "Ask about helicopter-based travel planning. Services, provider details, dates and availability must be verified before booking.",
    href: "/chardham-by-air",
    image: dhams[2].image,
    tag: "Helicopter enquiries",
  },
] as const;

export const contactMapHref =
  "https://www.google.com/maps/search/?api=1&query=Shop%20No.%203%2C%20Near%20Daksh%20Balaji%20Hospital%2C%20Kankhal%2C%20Haridwar%2C%20Uttarakhand%20249408";
