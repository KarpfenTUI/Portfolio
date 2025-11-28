import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="py-8 bg-primary border-t border-gray-800">
            <div className="container mx-auto px-6 text-center">
                <p className="text-muted text-sm">
                    © {new Date().getFullYear()} Oliver Beyer. All Rights Reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
