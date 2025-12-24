// lib/data.ts

export const siteConfig = {
    name: "ReTex AASTU",
    tagline: "Don't Waste It. Wear It.",
    description: "Transforming Ethiopia's plastic waste into premium polyester textiles. A Group 4 Integrated Engineering Project.",
};

export const impactStats = [
    { id: 1, label: "Energy Saved vs Virgin", value: "30%", icon: "Zap" },
    { id: 2, label: "Bottles Diverted", value: "5,000+", icon: "Recycle" },
    { id: 3, label: "Melting Precision", value: "±2°C", icon: "Thermometer" },
    { id: 4, label: "SDG Goals", value: "9 & 13", icon: "Globe" },
];

export const processSteps = [
    {
        step: "01",
        title: "Collection",
        desc: "Gathering post-consumer PET bottles from Addis Ababa."
    },
    {
        step: "02",
        title: "Shredding",
        desc: "Custom mechanical unit reduces bottles into clean flakes."
    },
    {
        step: "03",
        title: "Melting",
        desc: "Heating to 250°C in our prototype extrusion chamber."
    },
    {
        step: "04",
        title: "Extrusion",
        desc: "Drawing continuous polyester fiber through the nozzle."
    },
    {
        step: "05",
        title: "Textile",
        desc: "Woven into fabric for our sustainable fashion line."
    }
];

export const products = [
    {
        id: "p1",
        name: "The AASTU Eco-Polo",
        price: "450 ETB",
        category: "Men",
        image: "/images/tshirt.avif",
        bottles: 12,
    },
    {
        id: "p2",
        name: "Recycled Fleece Jacket",
        price: "1,200 ETB",
        category: "Unisex",
        image: "/images/jacket1.jpg",
        bottles: 25,
    },
    {
        id: "p3",
        name: "rPET Fiber Spool (Raw)",
        price: "Contact",
        category: "Industrial",
        image: "/images/spool.jfif",
        bottles: 50,
    }
];

export const teamMembers = [
    { name: "Betselot Demis", role: "Electrical & Computer Eng.", group: "Group A" },
    { name: "Salahuddin Hafiz", role: "Electrical & Computer Eng.", group: "Group A" },
    { name: "Eden Girma", role: "Electrical & Computer Eng.", group: "Group A" },
    { name: "Abdrehim Misbah", role: "Software Engineering", group: "Group B" },
    { name: "Dawit Tadele", role: "Software Engineering", group: "Group B" },
    { name: "Yohannes G/K", role: "Mechanical Eng.", group: "Group C" },
    { name: "Alhamdu Desalegn", role: "Electromechanical Eng.", group: "Group C" },
    { name: "Dejen Demissi", role: "Civil Engineering", group: "Group D" },
    { name: "Eyob Awash", role: "Environmental Engineering", group: "Group D" },
];

export const jobs = [
    {
        id: 1,
        title: "Plant Manager",
        type: "Full-time",
        location: "Kality Industrial Zone",
        desc: "Oversee the scale-up of our Group 4 Extrusion Prototype."
    },
    {
        id: 2,
        title: "Fashion Designer",
        type: "Contract",
        location: "Addis Ababa",
        desc: "Design new patterns using our rPET fiber output."
    }
];