import { Client, TablesDB, Query, ID } from "appwrite"

const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID
const  DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID
const  COLLECTION_ID = import.meta.env.VITE_APPWRITE_COLLECTION_ID

const client = new Client()
    .setEndpoint('https://cloud.appwrite.io/v1')
    .setProject(PROJECT_ID)

const tablesDB = new TablesDB(client);

export const updateSearchCount = async (searchTerm, movie) => {
    try {
        const result = await tablesDB.listRows({
            databaseId: DATABASE_ID,
            tableId:COLLECTION_ID,
            queries: [
                Query.equal('searchTerm', searchTerm)
            ]
        });

        console.log(result)

        if(result.rows.length > 0) {
            const doc =  result.rows[0]
            console.log(doc)

            await tablesDB.updateRow(DATABASE_ID, COLLECTION_ID, doc.$id, {
                count: doc.count + 1
            })
        } else {
            const poster_url = movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : `https://image.tmdb.org/t/p/w500`
            await tablesDB.createRow(DATABASE_ID, COLLECTION_ID, ID.unique(), {
                searchTerm,
                count: 1,
                movie_id: movie.id,
                poster_url: poster_url
            })
        }
    } catch (error) {
        console.log(error)
    }
}

export const getTrendingMovies = async () => {
    try {
        const result = await tablesDB.listRows({
            databaseId: DATABASE_ID,
            tableId: COLLECTION_ID,
            queries: [
                Query.limit(5),
                Query.orderDesc('count')
            ]
        });
        return result.rows
    } catch (error) {
        console.log(error)
    }
}