import conf from '../conf/conf.js'// b/c we require many things here like projectId,collectionId,etc

import { Client, Account, ID } from "appwrite";

export class AuthService {
    client = new Client();
    account;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
        this.account = new Account(this.client);  
    }

    async createAccount({email, password, name}){
        try{
            const userAccount = await this.account.create(ID.unique(), email, password, name);
            if(userAccount) {
                
                // call login method also account create hone k baad
                return this.login({email, password});
            } else {
                return userAccount;
            }
        }catch(error){
            throw error;
        }
    }
    
    async login({email, password }) {
        try {
          return  await this.account.createEmailPasswordSession(email,password);
        } catch(error) {
            throw error;
        }
    }

    async getCurrentUser(){//check if login h ya nahi
        try{
            return await this.account.get();
        }catch(error){
            console.log("Appwrite service :: getCurrentUser :: error", error);
            
        }

        return null
    }


    async logout(){
        try {
            await this.account.deleteSessions()
        } catch (error) {
            console.log("Appwrite service :: logout :: error", error);
            
        }
    }

}

const authService = new AuthService()  //AuthService class ka object/instance create ho raha hai.

export default authService//directly we are exporting object
  