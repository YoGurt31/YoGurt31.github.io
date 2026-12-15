import { Award, Code2, Cog, IdCard } from "lucide-react";

export const certificationCategories = [
    { id: "general", name: "General", icon: Award },
    {
        id: "engineering", name: "Engineering", icon: Cog
    },
    { id: "computing", name: "Computing", icon: Code2 },
    { id: "other", name: "Other", icon: IdCard },
];

export const certifications = [
    {
        name: "MATLAB Onramp",
        issuer: "MathWorks",
        category: "engineering",
        type: "Course Certificate",
    },
    {
        name: "Simulink Onramp",
        issuer: "MathWorks",
        category: "engineering",
        type: "Course Certificate",
    },
    {
        name: "Simscape Onramp",
        issuer: "MathWorks",
        category: "engineering",
        type: "Course Certificate",
    },
    {
        name: "Control Design Onramp with Simulink",
        issuer: "MathWorks",
        category: "engineering",
        type: "Course Certificate",
    },
    {
        name: "Stateflow Onramp",
        issuer: "MathWorks",
        category: "engineering",
        type: "Course Certificate",
    },
    {
        name: "AI Engineer for Data Scientists Associate",
        issuer: "DataCamp",
        category: "computing",
        type: "Certification",
    },
    {
        name: "Associate Data Scientist",
        issuer: "DataCamp",
        category: "computing",
        type: "Certification",
    },
    {
        name: "Python Developer Associate",
        issuer: "DataCamp",
        category: "computing",
        type: "Certification",
    },
    {
        name: "Python Data Associate",
        issuer: "DataCamp",
        category: "computing",
        type: "Certification",
    },
    {
        name: "SQL Associate",
        issuer: "DataCamp",
        category: "computing",
        type: "Certification",
    },
    {
        name: "AI Fundamentals",
        issuer: "DataCamp",
        category: "computing",
        type: "Certification",
    },
    {
        name: "Intro to Machine Learning",
        issuer: "Kaggle",
        category: "computing",
        type: "Course Certificate",
    },
    {
        name: "Lean Six Sigma White Belt",
        issuer: "Council for Six Sigma Certification",
        category: "other",
        type: "Certification",
    },
];