import conf from "../conf/conf";
import { Client, Databases, ID, Storage, Query } from "appwrite";


export class Service{
    client = new Client();
    databases;
    bucket;

    constructor(){
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
        this.databases = new Databases(this.client);
        this.bucket = new Storage(this.client);
    }

    async createPost({title, slug, content, featuredImage, status, userid}){
        try {
            return await this.databases.createDocument(
                conf.appwriteDatabaseId,
                conf.appwriteTableId,
                slug,  
                {
                    title,
                    content,
                    featuredImage,
                    status,
                    userid,
                }
        
            )
        } catch (error) {
            console.log("Error while creating post", error);
        }
    }
 
    async updatePost(slug, { title, content, featuredImage, status}){
        try{

            return await this.databases.updateDocument(
                conf.appwriteDatabaseId,
                conf.appwriteTableId,
                slug,  
                {
                    title,
                    content,
                    featuredImage,
                    status
                }
        
            )
        }catch(error){
            console.log("Error while updating post", error);
        }
    }

    async deletePost(slug){
        try {
            await this.databases.deleteDocument(
                conf.appwriteDatabaseId,
                conf.appwriteTableId,
                slug
            )
            return true;
        } catch (error) {
            console.log("Error while deleting post", error);
            return false;
        }
    }

    async getPost(slug){
        try {

            return await this.databases.getDocument(
                conf.appwriteDatabaseId,
                conf.appwriteTableId,
                slug
            );

        } catch (error) {
            console.log("Error while fetching posts", error);
            return false;
        }
    }

    async getPosts(queries = [Query.equal("status", "active")]){
        try {
            return await this.databases.listDocuments(
                conf.appwriteDatabaseId,
                conf.appwriteTableId,
                queries
            );
        } catch (error) {
            console.log("Error while fetching posts", error);
            return false;
        }
    }
    // file upload services
    async uploadFile(file){
        try {
            const response = await this.bucket.createFile(
                conf.appwriteBucketId,
                ID.unique(),
                file
            );
            return response;
        } catch (error) {
            console.log("Error while uploading file", error);
            return false;
        }
    }

    async deleteFile(fileId){
        try {
            await this.bucket.deleteFile(
                conf.appwriteBucketId,
                fileId
            );
            return true;
        } catch (error) {
            console.log("Error while deleting file", error);
            return false;
        }
    }

    getFilePreview(fileId){

        if(!fileId){
        console.warn("No fileId provided");
        return null;
    }
        console.log("Getting file preview for fileId:", fileId);
        return this.bucket.getFileView(
            conf.appwriteBucketId,
            fileId
        );
    }


}
const service = new Service();

export default service;