import { Mail } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export const socialLinks = [
    {
        name: "LinkedIn",
        username: "Gurtej Singh",
        url: "https://www.linkedin.com/in/gurtejsingh7121/",
        icon: FaLinkedin,
        enabled: true,
    },
    {
        name: "GitHub",
        username: "@YoGurt31",
        url: "https://github.com/YoGurt31",
        icon: FaGithub,
        enabled: true,
    },
    {
        name: "Email",
        username: "gurtejsingh7121@gmail.com",
        url: "mailto:gurtejsingh7121@gmail.com",
        icon: Mail,
        enabled: true,
    },
    {
        name: "YouTube",
        username: "@YoGurt317",
        url: "https://www.youtube.com/@YoGurt317",
        icon: FaYoutube,
        enabled: false,
    },
    {
        name: "X / Twitter",
        username: "@GurtejS317",
        url: "https://x.com/GurtejS317",
        icon: FaXTwitter,
        enabled: false,
    },
    {
        name: "Instagram",
        username: "@gurt3jyyy",
        url: "https://www.instagram.com/gurt3jyyy/",
        icon: FaInstagram,
        enabled: false,
    },
];