const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Movie = require('./models/Movie');
const Theatre = require('./models/Theatre');
const Show = require('./models/Show');
const User = require('./models/User');

dotenv.config();

const movies = [
    {
        title: "Inception",
        description: "Dom Cobb is a skilled thief, the absolute best in the dangerous art of extraction, stealing valuable secrets from deep within the subconscious during the dream state, when the mind is at its most vulnerable. Cobb's rare ability has made him a coveted player in this treacherous new world of corporate espionage, but it has also made him an international fugitive and cost him everything he has ever loved. Now Cobb is being offered a chance at redemption. One last job could give him his life back but only if he can accomplish the impossible, inception. Instead of the perfect heist, Cobb and his team of specialists have to pull off the reverse: their task is not to steal an idea, but to plant one. If they succeed, it could be the perfect crime. But no amount of careful planning or expertise can prepare the team for the dangerous enemy that seems to predict their every move. An enemy that only Cobb could have seen coming.",
        duration: 148,
        genre: "Sci-Fi",
        poster: "/posters/inception.png"
    },
    {
        title: "Interstellar",
        description: "In Earth's future, a global crop blight and second Dust Bowl are slowly rendering the planet uninhabitable. Professor Brand, a brilliant NASA physicist, is working on plans to save mankind by transporting Earth's population to a new home via a wormhole. But first, Brand must send former NASA pilot Cooper and a team of researchers through the wormhole and across the galaxy to find out which of three planets could be mankind's new home. The journey leads them to a remote part of the universe where they must navigate strange worlds and overcome impossible odds to find a future for humanity. A story of love, sacrifice, and the unbreakable bond between a father and daughter, set against the backdrop of the vast cosmos.",
        duration: 169,
        genre: "Adventure",
        poster: "/posters/interstellar.png"
    },
    {
        title: "The Dark Knight",
        description: "With the help of allies Lt. Jim Gordon and DA Harvey Dent, Batman has been able to keep a tight lid on crime in Gotham City. But when a vile young criminal calling himself the Joker suddenly throws the town into chaos, the caped crusader begins to tread a fine line between heroism and vigilantism. The Joker's plan is to push Batman to his breaking point and force him to abandon his moral code. As Gotham descends into anarchy, Batman must confront his greatest challenge yet: a foe who has no rules and no limits. The Dark Knight is a gritty, realistic take on the Batman mythos that explores the nature of good and evil and the consequences of one's choices.",
        duration: 152,
        genre: "Action",
        poster: "/posters/dark_knight.png"
    },
    {
        title: "Avatar: The Way of Water",
        description: "Set more than a decade after the events of the first film, 'Avatar: The Way of Water' begins to tell the story of the Sully family (Jake, Neytiri, and their kids), the trouble that follows them, the lengths they go to keep each other safe, the battles they fight to stay alive, and the tragedies they endure. The film explores the stunning underwater world of Pandora and introduces new tribes and creatures that inhabit the moon's oceans. As the RDA returns to exploit Pandora's resources, Jake and Neytiri must lead the Na'vi in a desperate fight to protect their home and their way of life. It's a visually spectacular epic that continues the groundbreaking journey started in the original Avatar.",
        duration: 192,
        genre: "Sci-Fi",
        poster: "/posters/avatar.png"
    }
];

const theatres = [
    { name: "PVR Cinemas", location: "Mall of India, Noida" },
    { name: "Cinepolis", location: "DLF Avenue, Saket" },
    { name: "Inox", location: "Nehru Place, Delhi" }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to DB for seeding...");

        await Movie.deleteMany({});
        await Theatre.deleteMany({});
        await Show.deleteMany({});

        const createdMovies = await Movie.insertMany(movies);
        const createdTheatres = await Theatre.insertMany(theatres);

        // Add some shows
        const shows = [];
        createdMovies.forEach(movie => {
            createdTheatres.forEach(theatre => {
                const showTime = new Date();
                showTime.setHours(18, 0, 0, 0); // 6:00 PM today
                shows.push({
                    movieId: movie._id,
                    theatreId: theatre._id,
                    showTime: showTime,
                    totalSeats: 100,
                    seatsBooked: []
                });
            });
        });

        await Show.insertMany(shows);
        console.log("Database Seeded Successfully!");
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedDB();
