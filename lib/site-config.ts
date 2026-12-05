/** Single source of truth for clinic facts. Facts marked confirm:true must be checked by the clinic before launch. */
export const site = {
  name: "Ritual Dentistry",
  url: "https://ritualdentistry.com",
  doctor: { name: "Dr. Smita Saraf", short: "Dr. Smita", slug: "/dr-smita-saraf/", council: "Delhi State Dental Council", reg: "A-14783", degrees: "BDS", since: 2011, years: "15" },
  phone: { display: "+91 11 4709 5030", tel: "tel:+911147095030" },
  whatsapp: { number: "918989505030", display: "+91 89895 05030" },
  email: "care@ritualdentistry.com",
  address: {
    line1: "A-11, 2nd Floor, Maharana Pratap Enclave",
    line2: "Pitampura, near Ram Mandir",
    city: "Delhi",
    pin: "110034",
    short: "A-11, 2nd Floor, Maharana Pratap Enclave, Pitampura",
  },
  geo: { lat: 28.68472, lng: 77.13673 },
  hours: { text: "Mon to Sat, 10 am to 8 pm", sunday: "Sunday by appointment", open: 600, close: 1200 },
  maps: {
    link: "https://share.google/Kb5xev9o0DObWiWgr",
    embed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.1646687309694!2d77.1367342755027!3d28.68472037563631!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d0334b46a4e65%3A0xe3ba517d0fcbff07!2sRitual%20Dentistry!5e0!3m2!1sen!2sin!4v1784703886725!5m2!1sen!2sin",
  },
  metro: [
    { name: "Shakurpur", line: "Pink Line", km: "about 1 km" },
    { name: "Kohat Enclave", line: "Red Line", km: "about 1.5 km" },
  ],
  social: { instagram: "https://www.instagram.com/ritualdentistry/", facebook: "https://www.facebook.com/ritualdentistry/" },
  agency: { name: "Automize Media Labs", url: "https://www.automizemedialabs.com/" },
  emergency: "Dental emergency with swelling or trouble breathing? Call 108 or 112",
} as const;

export const wa = (text?: string) =>
  `https://wa.me/${site.whatsapp.number}` + (text ? `?text=${encodeURIComponent(text)}` : "");

export const BOOK_TEXT = "Hello Ritual Dentistry, I would like to request an appointment.";
