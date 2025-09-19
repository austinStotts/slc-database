const { Client, Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    host: process.env.HOST,
    user: process.env.USER,
    database: process.env.DATABASE,
    password: process.env.PASSWORD,
    port: process.env.PORT,
    ssl: {
        rejectUnauthorized: false
    }
});


// name:"",
// showid:"",
// url:"",
// promo:"",
// banner:"",
// description: "",
// year:"",
// studio:"",
// episodes:"",
// tags: "",
// score: "",
// status: "",
// native: "",
// season: "",
// public: "",

// create table

let createTable = async () => {
    let client;
    try {
        client = await pool.connect();
        let result = await client.query(`
            CREATE TABLE shows (
                id serial PRIMARY KEY,
                name varchar(255),
                showid varchar(255) NOT NULL,
                url varchar(255),
                promo varchar(255),
                banner varchar(255),
                description varchar(255),
                year varchar(255),
                studio varchar(255),
                episodes varchar(255),
                tags varchar(255),
                score varchar(255),
                status varchar(255),
                native varchar(255),
                season varchar(255),
                public varchar(255)
            )`);
        return result.rows;
    } catch (err) {
        console.log(err);
    } finally {
        if(client) {
            client.release();
        } 
    }
}

// create entry

let createEnrty = async (show) => {
    let client;
    try {
        client = await pool.connect();
        let result = await client.query(`
            INSERT INTO shows (name, showid, url, promo, banner, description, year, studio, episodes, tags, score, status, native, season, public)
            VALUES (
                '${show.name}',
                '${show.showid}',
                '${show.url}',
                '${show.promo}',
                '${show.banner}',
                '${show.description}',
                '${show.year}',
                '${show.studio}',
                '${show.episodes}',
                '${show.tags}',
                '${show.score}',
                '${show.status}',
                '${show.native}',
                '${show.season}',
                '${show.public}'
            )`);
        return result.rows;
    } catch (err) {
        console.log(err);
    } finally {
        if(client) {
            client.release();
        } 
    }
}

// read enrty
let readEntry = async (showid) => {
    let client;
    try {
        client = await pool.connect();
        let result = await client.query(`SELECT * FROM shows WHERE showid = '${showid}';`);
        if(result.rowCount > 0) {
            return result.rows[0];
        } else {
            return -1;
        }
    } catch (err) {
        console.log(err);
    } finally {
        if(client) {
            client.release();
        } 
    }
}


// read all
let readAll = async () => {
    let client;
    try {
        client = await pool.connect();
        let result = await client.query(`SELECT * FROM shows;`);
        return result.rows;
    } catch (err) {
        console.log(err);
    } finally {
        if(client) {
            client.release();
        } 
    }
}

// update entry
let updateEntry = async (show) => {
    let client;
    try {
        client = await pool.connect();
        let result = await client.query(`UPDATE shows SET
            name = '${show.name}',
            url = '${show.url}',
            promo = '${show.promo}',
            banner = '${show.banner}',
            description = '${show.description}',
            year = '${show.year}',
            studio = '${show.studio}',
            episodes = '${show.episodes}',
            tags = '${show.tags}',
            score = '${show.score}',
            native = '${show.native}',
            season = '${show.season}',
            public = '${show.public}'
            WHERE showid = '${show.showid}'`);
        return result.rows;
    } catch (err) {
        console.log(err);
    } finally {
        if(client) {
            client.release();
        } 
    }
}

// delete entry
let deleteEntry = async (showid) => {
    let client;
    try {
        client = await pool.connect();
        let result = await client.query(`DELETE FROM shows WHERE showid = '${showid}';`);
        return result.rows;
    } catch (err) {
        console.log(err);
    } finally {
        if(client) {
            client.release();
        } 
    }
}



let myshow = {
    name: 'Tower of God',
    showid: 'tower_of_god',
    url: 'https://stevelovescartoons.s3.us-east-2.amazonaws.com/shows/tower_of_god/',
    promo: 'https://stevelovescartoons.s3.us-east-2.amazonaws.com/shows/tower_of_god/assets/promo.jpg',
    banner: 'https://stevelovescartoons.s3.us-east-2.amazonaws.com/shows/tower_of_god/assets/banner.jpg',
    description: 'idk',
    year: '2020',
    studio: 'idk',
    episodes: '12',
    tags: 'idk',
    score: 'idk',
    status: 'ended',
    native: 'idk',
    season: 'idk',
    public: 'true',
}

let myshow2 = {
    name: 'Bakemonogatari',
    showid: 'bakemonogatari',
    url: 'https://stevelovescartoons.s3.us-east-2.amazonaws.com/shows/bakemonogatari/',
    promo: 'https://stevelovescartoons.s3.us-east-2.amazonaws.com/shows/bakemonogatari/assets/promo.jpg',
    banner: 'https://stevelovescartoons.s3.us-east-2.amazonaws.com/shows/bakemonogatari/assets/banner.jpg',
    description: '',
    year: '2009',
    studio: 'Shaft',
    episodes: '15',
    tags: 'comedy drama mystery',
    score: '82',
    status: 'ended',
    native: 'idk',
    season: 'summer',
    public: 'true',
}

// createEnrty(myshow);
// readAll()
// .then(result => { console.log('result', result) })
// updateEntry(myshow2);
// readEntry('tower_of_god');
// deleteEntry('tower_of_god')
// .then(result => { console.log(result) });

module.exports = { createEnrty, readEntry, readAll, updateEntry, deleteEntry }