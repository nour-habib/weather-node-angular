import { pool } from '../db/db.js';

export async function getItemById(id){
    const { rows } = await pool.query(
        'SELECT id, city FROM weather WHERE id = $id',
        [id]
    );
};

async function getData(){
    console.log("backend: getData()");
    const { rows } = await pool.query(
        `SELECT h.id, h.note, c.city, c.country, c.lat as latitude, c.long as longitude, h.date, h.max_temp, h.min_temp, h.avg_temp
        FROM history h
        JOIN city c ON c.id = h.city_id
        ORDER BY c.city, h.date
        `);
    return rows;
};


async function remove(id)
{
    const { rowCount } = await pool.query('DELETE FROM history WHERE id = $1', [id]);

    return rowCount > 0;
}

async function update({id, note})
{
    await pool.query('UPDATE history SET note = $2 WHERE id = $1', [id, note]);
}


async function save({city, country, latitude, longitude, dates, max_temp, min_temp, avg_temp})
{
    const query = `INSERT INTO city (city, country, lat, long) 
    VALUES ($1, $2, $3, $4)
    ON CONFLICT (city, country) DO UPDATE SET city = EXCLUDED.city
    RETURNING id`;

    const values = [city, country, latitude, longitude];

    const result = await pool.query(query, values);

    const cityId = result.rows[0].id;

    for(let i=0 ;i <dates.length;i++)
    {
        await pool.query(
            `INSERT INTO history (city_id, date, max_temp, min_temp, avg_temp)
            VALUES ($1, $2, $3, $4, $5)
            ON CONFLICT (city_id, date) DO NOTHING`,
            [cityId, dates[i], max_temp[i], min_temp[i], avg_temp[i]]
        );
    }

    return { cityId, saved: dates.length };
}

export const weather = { getItemById, getData, save, remove, update };