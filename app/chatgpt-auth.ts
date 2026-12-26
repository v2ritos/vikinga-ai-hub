// Only for an environment where the hosting gateway authenticates users, strips untrusted identity headers, and injects its own verified identity. Replace this adapter for other hosts.
import {headers} from "next/headers";
import {redirect} from "next/navigation";
export async function getChatGPTUser(){const h=await headers();const userId=h.get("oai-authenticated-user-id"),email=h.get("oai-authenticated-user-email");return userId&&email?{userId,email}:null;}
export async function requireChatGPTUser(returnTo:string){const user=await getChatGPTUser();if(user)return user;redirect("/signin-with-chatgpt?return_to="+encodeURIComponent(returnTo));}
