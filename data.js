const propertyData = [
    {
        id: 1,
        image: "https://themewagon.github.io/property/images/img_1.jpg",
        price: "$1,291,000",
        address: "5232 California Fake, Ave. 21BC",
        location: "California, USA",
        beds: 2,
        baths: 2
    },
    {
        id: 2,
        image: "https://themewagon.github.io/property/images/img_2.jpg",
        price: "$2,450,000",
        address: "984 Sunshine Blvd, Suite 10",
        location: "Miami, Florida",
        beds: 4,
        baths: 3
    },
    {
        id: 3,
        image: "https://themewagon.github.io/property/images/img_3.jpg",
        price: "$985,000",
        address: "1200 Mountain View Rd.",
        location: "Denver, Colorado",
        beds: 3,
        baths: 2
    },
    {
        id: 4,
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop",
        price: "$1,250,000",
        address: "4502 Ocean Drive",
        location: "Miami, Florida",
        beds: 4,
        baths: 3
    },
    {
        id: 5,
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop",
        price: "$875,000",
        address: "789 Pine Hill Lane",
        location: "Seattle, Washington",
        beds: 3,
        baths: 2
    },
    {
        id: 6,
        image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1000&auto=format&fit=crop",
        price: "$2,100,000",
        address: "12 Beverly Hills Blvd.",
        location: "Los Angeles, California",
        beds: 5,
        baths: 4
    },
    {
        id: 7,
        image: "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?q=80&w=1000&auto=format&fit=crop",
        price: "$650,000",
        address: "321 Oakwood St.",
        location: "Austin, Texas",
        beds: 2,
        baths: 2
    }

];

const testimonialData = [
    {
        id: 1,
        image: "https://themewagon.github.io/property/images/person_4-min.jpg",
        name: "Dave Smith",
        rating: 5,
        text: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
        position: "Designer, Co-founder"
    },
    {
        id: 2,
        image: "https://themewagon.github.io/property/images/person_1-min.jpg",
        name: "James Smith",
        rating: 5,
        text: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
        position: "Designer, Co-founder"
    },
    {
        id: 3,
        image: "https://themewagon.github.io/property/images/person_2-min.jpg",
        name: "James Smith",
        rating: 5,
        text: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
        position: "Designer, Co-founder"
    },
    {
        id: 4, 
        image: "https://themewagon.github.io/property/images/person_3-min.jpg",
        name: "Alicia Huston",
        rating: 5,
        text: "Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean. A small river named Duden flows by.",
        position: "Senior Manager, Real Estate"
    },
    {
        id: 5,
        image: "https://i.pravatar.cc/150?u=55",
        name: "Michael Roberts",
        rating: 5,
        text: "Finding the perfect home was stressful until I met this team. They understood exactly what I needed and found a hidden gem in the city.",
        position: "Home Buyer"
    },
    {
        id: 6,
        image: "https://i.pravatar.cc/150?u=23",
        name: "Sophia Lee",
        rating: 5,
        text: "Professionalism at its finest. They handled the selling of my property with such care and got me a price slightly above the market value.",
        position: "Property Investor"
    },
    {
        id: 7,
        image: "https://i.pravatar.cc/150?u=12",
        name: "James Carter",
        rating: 4,
        text: "Great support throughout the rental process. Quick responses and very transparent about all the fees involved. Highly recommended.",
        position: "Tenant"
    },
    {
        id: 8,
        image: "https://i.pravatar.cc/150?u=98",
        name: "Olivia Martinez",
        rating: 5,
        text: "I highly recommend their services. The agents are knowledgeable about the local market and really listen to your specific needs.",
        position: "Business Owner"
    },
    {
        id: 9,
        image: "https://i.pravatar.cc/150?u=41",
        name: "William Turner",
        rating: 5,
        text: "Seamless experience from start to finish. The paperwork was handled efficiently, and I felt supported every step of the way.",
        position: "First-time Buyer"
    }
];

const agentsData = [
    {
        id: 1,
        image: "https://themewagon.github.io/property/images/person_1-min.jpg",
        name: "James Doe",
        position: "Senior Property Consultant",
        bio: "James has over 10 years of experience in luxury real estate, helping clients find their perfect high-end homes.",
        social: {
            twitter: "#",
            facebook: "#",
            linkedin: "#",
            instagram: "#"
        }
    },
    {
        id: 2,
        image: "https://themewagon.github.io/property/images/person_2-min.jpg",
        name: "Jean Smith",
        position: "Residential Sales Specialist",
        bio: "Jean is known for her exceptional negotiation skills and deep knowledge of the local suburban market.",
        social: {
            twitter: "#",
            facebook: "#",
            linkedin: "#",
            instagram: "#"
        }
    },
    {
        id: 3,
        image: "https://themewagon.github.io/property/images/person_3-min.jpg",
        name: "Alicia Huston",
        position: "Commercial Leasing Agent",
        bio: "Alicia specializes in office and retail spaces, providing strategic advice to business owners and investors.",
        social: {
            twitter: "#",
            facebook: "#",
            linkedin: "#",
            instagram: "#"
        }
    },
    {
        id: 4, 
        image: "https://i.pravatar.cc/150?u=14",
        name: "Mark Wilson",
        position: "Investment Advisor",
        bio: "Mark helps first-time buyers and seasoned investors navigate the complex world of real estate finance.",
        social: {
            twitter: "#",
            facebook: "#",
            linkedin: "#",
            instagram: "#"
        }
    },
    {
        id: 5,
        image: "https://i.pravatar.cc/150?u=45",
        name: "Sarah Jenkins",
        position: "Senior Broker",
        bio: "With over 15 years of experience, Sarah specializes in luxury properties and exclusive residential listings in the city center.",
        social: {
            twitter: "#",
            facebook: "#",
            linkedin: "#",
            instagram: "#"
        }
    },
    {
        id: 6,
        image: "https://i.pravatar.cc/150?u=68",
        name: "David Chen",
        position: "Commercial Specialist",
        bio: "David is the go-to expert for office spaces and retail locations, helping businesses find their perfect headquarters.",
        social: {
            twitter: "#",
            facebook: "#",
            linkedin: "#",
            instagram: "#"
        }
    },
    {
        id: 7,
        image: "https://i.pravatar.cc/150?u=49",
        name: "Emily Rodriguez",
        position: "Rental Manager",
        bio: "Emily focuses on the rental market, ensuring tenants find comfortable homes and landlords get reliable occupants.",
        social: {
            twitter: "#",
            facebook: "#",
            linkedin: "#",
            instagram: "#"
        }
    },
    {
        id: 8,
        image: "https://i.pravatar.cc/150?u=12",
        name: "Michael Chang",
        position: "Property Consultant",
        bio: "Michael provides in-depth market analysis and valuation services to help clients make informed selling decisions.",
        social: {
            twitter: "#",
            facebook: "#",
            linkedin: "#",
            instagram: "#"
        }
    },
    {
        id: 9,
        image: "https://i.pravatar.cc/150?u=33",
        name: "Jessica Thompson",
        position: "Client Relations",
        bio: "Jessica ensures that every client's journey is smooth, handling negotiations and paperwork with a smile.",
        social: {
            twitter: "#",
            facebook: "#",
            linkedin: "#",
            instagram: "#"
        }
    }
];