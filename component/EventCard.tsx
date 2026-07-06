import Link from "next/link";
import Image from "next/image";

interface EventProps {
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

const EventCard = ({id, title, image, location, startDate, endDate, timezone }: EventProps) => {
    return (
        <Link href={`/events/${id}`} id="event-card">
            <Image src={image} alt={title} width={430} height={320} className="poster" />

            <div className="flex flex-row gap-2">
                <Image src="/icons/pin.svg" alt="location" width={15} height={15} />
                <p>{location.country}</p>
            </div>

            <p className="title">{title}</p>

            <div className="datetime">
                <div>
                    <Image src="/icons/calendar.svg" alt="date" width={15} height={15} />
                    <p> From: {startDate} To: {endDate}</p>
                </div>
                <div>
                    <Image src="/icons/clock.svg" alt="time" width={15} height={15} />
                    <p>{timezone}</p>
                </div>
            </div>
        </Link>
    )
}

export default EventCard