import conf from "../conf/conf";
import { Client, Account, ID } from "appwrite";

export class AuthService{
    client = new Client();
    account;

    constructor(){
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
        this.account = new Account(this.client);
    }

    async createAccount({email, password, name}){
        console.log("Creating account with email:", email);
        try {
           const userAccount = await this.account.create(ID.unique(), email, password, name);

           if(userAccount){
            // Call another method
            console.log("Account created successfully, logging in...");
            return this.login({email, password});

           }else{
            console.log("Account creation failed");
            return userAccount;

           }

           

        } catch (error) {
            throw error;
            
        }
    }

    async login ({email, password}){
            try {
                console.log("Attempting to log in...");
                 return await this.account.createEmailPasswordSession(email, password);
            } catch (error) {
                console.log("Error while logging in", error);
                throw error;
            }
    }

    async getCurrentUser() {
        try {
            console.log("Fetching current user...");
            return await this.account.get();
        } catch (error) {
            console.log("Error while fetching current user", error);
            return null;
        }
    }

    async logout(){
        try {
            await this.account.deleteSessions("current");
        } catch (error) {
            console.log("Error while logging out", error);
        }  
    }

}

const authService = new AuthService();

export default authService;





