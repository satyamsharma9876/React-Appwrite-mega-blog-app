import conf from '../conf/conf.js'
import { Client, ID, Databases, Storage, Query } from "appwrite"


export class Service{
    client = new Client();// Appwrite SDK का Client object create हो रहा है.
    databases;      //database operations के लिए variable
    bucket;        //storage/file upload के लिए variable

    constructor(){ //जब new Service() होगा तब constructor automatically चलेगा.
        this.client
        .setEndpoint(conf.appwriteUrl)
        .setProject(conf.appwriteProjectId);
    this.databases = new Databases(this.client);    //Database service initialize
    this.bucket = new Storage(this.client)       //storage service initialize
    }
    
    // Post related services
    async createPost({title, slug, content, featuredImage, status, userid}){// why {} b/c for destructuring, जो object आएगा, उससे direct values निकाल लो.
        try{
            return await this.databases.createDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug,  //document Id, or neeche {} me sb actual data है document का or Appwrite को document data object format में चाहिए. isilye bhej rhe h
                {
                    title,
                    content,
                    featuredImage,
                    status,
                    userid,
                }

            )
        }catch(error){
            console.log("Appwrite service :: createPost :: error", error);
            
        }
    }


    async updatePost(slug, {title, content, featuredImage, status}){// slug is used to identify document,konsa document update krna h, {} me update hone vale data objects hai
        try {
            return await this.databases.updateDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug,
                {
                    title,
                    content,
                    featuredImage,
                    status,
                }

            );
        } catch (error) {
            console.log("Appwrite service :: updatePost :: error", error);
            
        }
    }

    async deletePost(slug){// only document id needed for delete
        try {
             await this.databases.deleteDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug
            )
            return true
        } catch (error) {
             console.log("Appwrite service :: deletePost :: error", error);
             return false
        }
    }

    async getPost(slug){
        try {
          return await this.databases.getDocument(
            conf.appwriteDatabaseId,
            conf.appwriteCollectionId,
            slug
          )
        } catch (error) {
            console.log("Appwrite service :: getPost :: error", error);
            return false;
        }
    }

    async getPosts(queries = [Query.equal("status", "active")]){   //Sirf वही documents लाओ जिनका: status === active
        try {
            return await this.databases.listDocuments(
            conf.appwriteDatabaseId,
            conf.appwriteCollectionId,
            queries,
            
            ) 
        } catch (error) {
            console.log("Appwrite service :: getPosts :: error", error);
            return false;
        }
    }

    // file upload services

    async uploadFile(file){
        try {
            return await this.bucket.createFile(
                conf.appwriteBucketId,
                ID.unique(),
                file
            )
        } catch (error) {
            console.log("Appwrite service :: uploadFile :: error", error);
            return false
        }
    }

    async deleteFile(fileId){
        try {
             await this.bucket.deleteFile(
                conf.appwriteBucketId,
                fileId
            )
            return true
        } catch (error) {
            console.log("Appwrite service :: deleteFile :: error", error);
            return false
        }
    }

    getFilePreview(fileId){
       return this.bucket.getFilePreview(
          conf.appwriteBucketId,
          fileId
       )
    }
}

const  appwriteService= new Service()
export default appwriteService



