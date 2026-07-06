import Link from "next/link";
import Image from "next/image";

const Navbar = () => {
    return (
        <header>
            <nav>
                <Link href='/' className="logo">
                    <Image src="/icons/logoo.png" alt="logo" width={25} height={25} className="logo"  />

                    <p>Event Center</p>
                </Link>

                <ul>
                    <Link href="/">Home</Link>
                    <Link href="/">Events</Link>
                    <Link href="/">Add Event</Link>
                </ul>
            </nav>
        </header>
    )
}

export default Navbar