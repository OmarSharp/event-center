'use client';

import Image from "next/image";

const ExploreBtn = () => {
    return (
        <button type="button" id="view-btn" className="mt-9 mx-auto" onClick={() => console.log('CLICK')}>
            <a href="#events">
                View Events
                <Image src="/icons/arrow-down.svg" alt="arrow-down" width={25} height={25} />
            </a>
        </button>
    )
}

export default ExploreBtn