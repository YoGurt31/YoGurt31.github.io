import { Boxes, Cpu, Printer, Wrench } from "lucide-react";

export const workshopCategories = [
    {
        id: "fabrication",
        name: "Digital Fabrication",
        icon: Printer,
        items: [
            { type: "3D Printer", brand: "Bambu Lab", model: "H2C" },
            {
                type: "Hotend System", brand: "Bambu Lab", model: "Vortek"
            },
            { type: "Filament Management", brand: "Bambu Lab", model: "AMS 2 Pro" },
            {
                type: "High-Temperature Drying", brand: "Bambu Lab", model: "AMS HT"
            },
            { type: "Digital Cutting", brand: "Bambu Lab", model: "Cutting Module" },
        ],
    },
    {
        id: "tools",
        name: "Tools & Assembly",
        icon: Wrench,
        items: [
            { type: "Digital Caliper", brand: "Jiavarry", model: "6-inch / 150 mm" },
            {
                type: "Heat Gun", brand: "SEEKONE", model: "350W Mini Heat Gun"
            },
            { type: "Needle Files", brand: "Generic", model: "6-Piece Carbon Steel Mini Set" },
            {
                type: "Wire Stripper", brand: "Mr. Pen", model: "Wire Stripper"
            },
        ],
    },
    {
        id: "electronics",
        name: "Electronics & Mechatronics",
        icon: Cpu,
        items: [
            {
                type: "NFC Tags", brand: "Generic", model: "NFC Sticker Tags"
            },
        ],
    },
    {
        id: "materials",
        name: "Materials & Hardware",
        icon: Boxes,
        items: [
            { type: "Filament", brand: "Bambu Lab", model: "PLA" },
            {
                type: "Filament", brand: "Bambu Lab", model: "PETG"
            },
            { type: "Filament", brand: "Bambu Lab", model: "ABS" },
            {
                type: "Filament", brand: "Bambu Lab", model: "TPU"
            },
            { type: "Filament", brand: "Bambu Lab", model: "PLA-CF" },
            {
                type: "Filament", brand: "Bambu Lab", model: "PPA-CF"
            },
            { type: "Vinyl", brand: "Bambu Lab", model: "Matte Heat Transfer" },
            {
                type: "Vinyl", brand: "Bambu Lab", model: "Carbon Fiber Texture Removable"
            },
        ],
    },
];

export const fabricationPrinter = {
    name: "Bambu Lab H2C",
    image: "/workshop/H2C.png",
    scale: 1.25,
    description: "Multi-material additive manufacturing and digital cutting platform equipped with the Vortek interchangeable hotend system.",
    tags: [
        "FDM",
        "Vortek",
        "Multi-Material",
        "Engineering Materials",
        "Digital Cutting",
    ],
};

export const fabricationAccessories = [
    {
        name: "AMS 2 Pro",
        image: "/workshop/AMS-2-PRO.png",
        description: "Automated multi-material management and drying.",
        scale: 1.8,
    },
    {
        name: "AMS HT",
        image: "/workshop/AMS-HT.png",
        description: "High-temperature drying for hygroscopic materials.",
        scale: 1.625,
    },
    {
        name: "Cutting Module",
        image: "/workshop/CUTTING-MODULE.png",
        description: "Digital blade cutting for compatible sheet materials.",
        scale: 1.0,
    },
];