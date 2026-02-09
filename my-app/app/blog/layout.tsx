import { Metadata } from "next";
import { Children } from "react";


export const metadata :Metadata = {
    title: "Manish Gupta Blogs",
    description : "Super Handsome Manish Gupta Blogs",
    
}
export default function Layout({children}:{children:React.ReactNode}){
    return (
        <div className="bg-red-200 text-black h-screen w-full flex justify-center items-center p-2">
            {children}
        </div>
    )

}