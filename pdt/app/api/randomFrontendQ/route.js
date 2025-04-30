import { createClient } from "@supabase/supabase-js";

/*
Connect to supabase
Get all IDS
Choose random row
Give random row
*/


const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)

export async function GET(req, res) {
    // Get all IDs
    const { data: ids, error } = await supabase
    .from('questions')
    .select('id')

    if (error || !ids.length) {
        return new Response(JSON.stringify({ error: 'No questions found.' }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        })
    }

    // Choose a random one
    const randomId = ids[Math.floor(Math.random() * ids.length)].id

    // Fetch the full question
    const { data, error: qError } = await supabase
    .from('questions')
    .select('*')
    .eq('id', randomId)
    .single()
    if (qError) return new Response(JSON.stringify({ error: 'Error getting random frontend question.' + qError.message }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
    });

    //return data
    return new Response(JSON.stringify(data), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
    });
}