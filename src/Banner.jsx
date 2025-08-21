import React from 'react';

const Banner = () => {
    return (
            <div className="hero bg-base-200 rounded-3xl">
                <div className="hero-content flex-col lg:flex-row-reverse">
                    <img src="https://i.ibb.co.com/khHN7Pk/9780143454212.jpg" className="max-w-sm rounded-lg shadow-2xl" />
                    <div>
                        <h1 className="text-5xl font-bold justify-end items-center font-playfair max-w-lg mb-4">
                            Books to freshen up your bookshelf
                        </h1>
                        <button className="btn btn-primary bg-pBg ">Get Started</button>
                    </div>
                </div>
            </div>
    );
};

export default Banner;