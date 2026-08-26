"use server";

import {auth} from "@/auth";

import { db } from "@/lib/db";


export const getUserById = async (id:string)=>{
    try {
        const user = await db.user.findUnique({
            where:{id},
            include:{
                accounts:true
            }
        })
        return user
    } catch (error) {
         console.log(error)
        return null
    }
}

export const getAccountByUserId = async(userId:string)=>{
    try {
        const account = await db.account.findFirst({
            where:{
                userId
            }
        })

        return account
        
    } catch (error) {
         console.log(error)
        return null
    }
}

export const currentUser  = async()=>{
    if (process.env.AUTH_GITHUB_ID === "dummy") {
        try {
            const mockEmail = "developer@example.com";
            const dbUser = await db.user.upsert({
                where: { email: mockEmail },
                update: {},
                create: {
                    name: "Developer",
                    email: mockEmail,
                    role: "USER"
                }
            });
            return dbUser;
        } catch (e) {
            console.error("Mock user creation failed:", e);
            return {
                id: "mock-user-id",
                name: "Developer",
                email: "developer@example.com",
                role: "USER"
            };
        }
    }
    const user = await auth();
    return user?.user;
}