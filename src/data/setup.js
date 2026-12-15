import { Headphones, Monitor, Mouse } from "lucide-react";

export const setupCategories = [
    {
        id: "computer",
        name: "Computer",
        icon: Monitor,
        items: [
            { type: "Motherboard", brand: "ASUS", model: "ROG Maximus Z790 Dark Hero" },
            {
                type: "Processor", brand: "Intel", model: "Core i9-14900K"
            },
            { type: "Graphics Card", brand: "GIGABYTE", model: "GeForce RTX 4060 Ti Eagle OC 8G" },
            {
                type: "Memory", brand: "CORSAIR", model: "VENGEANCE RGB DDR5 32GB (2×16GB)"
            },
            { type: "Storage", brand: "Samsung", model: "990 EVO 1TB NVMe SSD" },
            {
                type: "Power Supply", brand: "ASUS", model: "ROG Thor 850W Platinum II"
            },
            { type: "CPU Cooler", brand: "NZXT", model: "Kraken 280mm AIO" },
            {
                type: "Case", brand: "NZXT", model: "H5 Elite Compact ATX"
            },
            { type: "Operating System", brand: "Microsoft", model: "Windows 11" },
            {
                type: "Internet", brand: "Verizon", model: "Fios 1 Gig (1000 Mbps Up/Down)"
            },
        ],
    },
    {
        id: "peripherals",
        name: "Peripherals",
        icon: Mouse,
        items: [
            {
                type: "Monitor", brand: "ASUS", model: 'TUF Gaming VG32VQ1B — 32" 1440p HDR Curved'
            },
            { type: "Primary Mouse", brand: "Logitech", model: "G305" },
            {
                type: "Secondary Mouse", brand: "Logitech", model: "MX Master 4"
            },
            { type: "Keyboard", brand: "Logitech", model: "G413 SE Full-Size" },
            {
                type: "Webcam", brand: "Logitech", model: "Brio 4K"
            },
            { type: "USB-C Hub", brand: "Anker", model: "10-in-1 Desktop USB-C Hub" },
        ],
    },
    {
        id: "audio",
        name: "Audio",
        icon: Headphones,
        items: [
            { type: "Headphones", brand: "Sony", model: "WH-1000XM5" },
        ],
    },
];