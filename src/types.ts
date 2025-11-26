export interface Content {
    personal: {
        name: string;
        title: string;
        tagline: string;
        email: string;
        socials: {
            github: string;
            linkedin: string;
            twitter: string;
        };
    };
    about: {
        image: string;
        bio: string;
    };
    services: {
        title: string;
        description: string;
        icon: string;
    }[];
    portfolio: {
        title: string;
        description: string;
        image: string;
        tags: string[];
        links: {
            demo: string;
            github: string;
        };
    }[];
    contact: {
        message: string;
    };
}
