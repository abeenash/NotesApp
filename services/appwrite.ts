import { Account, Client, Databases } from "react-native-appwrite";

interface AppWriteConfig{
    endpoint: string
    projectId: string
    db: string
    col:{
        notes: string
    }
}

/* a smart way to use process.env. Later, when it's switched to 
production database, I just change .env file, not this file's code*/
const config: AppWriteConfig = {
    endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!,
    projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!,
    db: process.env.EXPO_PUBLIC_APPWRITE_DB_ID!,
    col: {
        notes: process.env.EXPO_PUBLIC_APPWRITE_COL_NOTES_ID!
    }
}

/* Client is the core engine of the Appwrite SDK.
.setPlatform() is critical for mobile. It tells Appwrite that I am 
an Android/iOS app (in this case, just Android) with this specific bundle ID
so trust my requests.
Then I passed that authenticated client into new Databases(client) to 
unlock database commands.  */
const client = new Client();

if (config.endpoint) {
    client.setEndpoint(config.endpoint);
} else {
    console.warn("Appwrite endpoint is not defined. Please check your environment variables.");
}

if (config.projectId) {
    client.setProject(config.projectId);
} else {
    console.warn("Appwrite project ID is not defined. Please check your environment variables.");
}

const packageName = process.env.EXPO_PUBLIC_APPWRITE_PACKAGE_NAME;
if (packageName) {
    client.setPlatform(packageName);
} else {
    console.warn("Appwrite package name is not defined. Please check your environment variables.");
}

const database = new Databases(client)

const account = new Account(client)

export { account, client, config, database };

