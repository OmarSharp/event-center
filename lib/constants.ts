export type Event  = {
    id: string;
    title: string;
    image: string;
    type: "Conference" | "Hackathon" | "Meetup";
    organizer: string;
    startDate: string;
    endDate: string;
    timezone: string;
    location: {
        venue: string;
        city: string;
        country: string;
    };
    mode: "In Person" | "Online" | "Hybrid";
    topics: string[];
    price: {
        currency: string;
        amount: number;
        label: string;
    };
    attendees: number;
    registrationOpen: boolean;
    featured: boolean;
    url: string;
}

export const events: Event[] = [
    {
        id: "dev-001",
        title: "Google I/O 2026",
        image: "/images/event1.png",
        type: "Conference",
        organizer: "Google",
        startDate: "2026-05-19",
        endDate: "2026-05-20",
        timezone: "America/Los_Angeles",
        location: {
            venue: "Shoreline Amphitheatre",
            city: "Mountain View",
            country: "USA",
        },
        mode: "Hybrid",
        topics: ["AI", "Android", "Web", "Cloud", "Firebase"],
        price: {
            currency: "USD",
            amount: 0,
            label: "Free Livestream",
        },
        attendees: 7000,
        registrationOpen: true,
        featured: true,
        url: "https://io.google",
    },
    {
        id: "dev-002",
        title: "GitHub Universe 2026",
        image: "/images/event2.png",
        type: "Conference",
        organizer: "GitHub",
        startDate: "2026-10-28",
        endDate: "2026-10-29",
        timezone: "America/Los_Angeles",
        location: {
            venue: "Moscone Center",
            city: "San Francisco",
            country: "USA",
        },
        mode: "Hybrid",
        topics: ["GitHub", "Copilot", "AI", "Open Source"],
        price: {
            currency: "USD",
            amount: 999,
            label: "Conference Pass",
        },
        attendees: 12000,
        registrationOpen: true,
        featured: true,
        url: "https://githubuniverse.com",
    },
    {
        id: "dev-003",
        title: "AWS re:Invent 2026",
        image: "/images/event3.png",
        type: "Conference",
        organizer: "Amazon Web Services",
        startDate: "2026-11-30",
        endDate: "2026-12-04",
        timezone: "America/Los_Angeles",
        location: {
            venue: "The Venetian",
            city: "Las Vegas",
            country: "USA",
        },
        mode: "In Person",
        topics: ["Cloud", "Serverless", "DevOps", "AI"],
        price: {
            currency: "USD",
            amount: 2199,
            label: "Full Pass",
        },
        attendees: 60000,
        registrationOpen: true,
        featured: false,
        url: "https://reinvent.awsevents.com",
    },
    {
        id: "dev-004",
        title: "Hack MIT 2026",
        image: "/images/event4.png",
        type: "Hackathon",
        organizer: "MIT",
        startDate: "2026-09-19",
        endDate: "2026-09-20",
        timezone: "America/New_York",
        location: {
            venue: "MIT Campus",
            city: "Cambridge",
            country: "USA",
        },
        mode: "In Person",
        topics: ["AI", "Robotics", "FinTech"],
        price: {
            currency: "USD",
            amount: 0,
            label: "Free",
        },
        attendees: 1000,
        registrationOpen: true,
        featured: true,
        url: "https://hackmit.org",
    },
    {
        id: "dev-005",
        title: "MLH Global Hack Week",
        image: "/images/event5.png",
        type: "Hackathon",
        organizer: "Major League Hacking",
        startDate: "2026-08-10",
        endDate: "2026-08-16",
        timezone: "UTC",
        location: {
            venue: "Online",
            city: "Remote",
            country: "Global",
        },
        mode: "Online",
        topics: ["Open Source", "AI", "APIs", "Web"],
        price: {
            currency: "USD",
            amount: 0,
            label: "Free",
        },
        attendees: 5000,
        registrationOpen: true,
        featured: false,
        url: "https://mlh.io",
    },
    {
        id: "dev-006",
        title: "React London Meetup",
        image: "/images/event6.png",
        type: "Meetup",
        organizer: "React London",
        startDate: "2026-07-16",
        endDate: "2026-07-16",
        timezone: "Europe/London",
        location: {
            venue: "CodeNode",
            city: "London",
            country: "United Kingdom",
        },
        mode: "In Person",
        topics: ["React", "TypeScript", "Frontend"],
        price: {
            currency: "GBP",
            amount: 0,
            label: "Free",
        },
        attendees: 250,
        registrationOpen: true,
        featured: false,
        url: "https://www.meetup.com/react-london",
    },
    {
        id: "dev-007",
        title: "Devoxx Belgium 2026",
        image: "/images/event7.png",
        type: "Conference",
        organizer: "Devoxx",
        startDate: "2026-10-05",
        endDate: "2026-10-09",
        timezone: "Europe/Brussels",
        location: {
            venue: "Kinepolis",
            city: "Antwerp",
            country: "Belgium",
        },
        mode: "In Person",
        topics: ["Java", "Cloud", "Kubernetes", "AI"],
        price: {
            currency: "EUR",
            amount: 799,
            label: "Standard Ticket",
        },
        attendees: 3500,
        registrationOpen: true,
        featured: false,
        url: "https://devoxx.com",
    },
    {
        id: "dev-008",
        title: "JSNation Live",
        image: "/images/event8.png",
        type: "Conference",
        organizer: "GitNation",
        startDate: "2026-06-11",
        endDate: "2026-06-12",
        timezone: "Europe/Amsterdam",
        location: {
            venue: "Taets Art and Event Park",
            city: "Amsterdam",
            country: "Netherlands",
        },
        mode: "Hybrid",
        topics: ["JavaScript", "Node.js", "React", "AI"],
        price: {
            currency: "EUR",
            amount: 549,
            label: "Standard Pass",
        },
        attendees: 2500,
        registrationOpen: true,
        featured: true,
        url: "https://jsnation.com",
    },
];