import 'dotenv/config';
import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { eq } from 'drizzle-orm';
import { users } from './schema';

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle({ client: sql });


async function main() {
    const user: typeof users.$inferInsert = {
        name: 'kushal',
        email: 'kushal@example.com',
    };
    await db.insert(users).values(user);
    console.log('New user created!')
    const allUsers = await db.select().from(users);
    console.log('Getting all users from the database: ', allUsers)

    await db
        .update(users)
        .set({
            name: "kushal"
        })
        .where(eq(users.email, user.email));
    console.log('User info updated!')
    // await db.delete(users).where(eq(users.email, user.email));
    console.log('User deleted!')
}
main();