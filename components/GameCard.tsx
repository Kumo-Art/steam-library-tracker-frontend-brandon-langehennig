"use client"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import Image from "next/image";
import { steamImg } from "@/dataservices/images";
import { Button } from "@base-ui/react";
import { editGame } from "@/dataservices/dataservices";


interface GameCardProps {
    name: string;
    inLibrary: boolean;
    onWishlist: boolean;
    achievements: number;
    isCompleted: boolean;
    rating: number;
}





const GameCard = async ({name, inLibrary, onWishlist, achievements, isCompleted, rating}: GameCardProps) => {

     const updateGame = await editGame();

    return (
        <main>
            <div>
                <Card className="w-140 h-200 m-10 gap-20">
                    <Image
                       src={steamImg}
                       alt="steam icon"
                       width={1000}
                       height={1000}
                       className="w-100 h-100"  
                    
                    >


                    </Image>
                    <CardHeader className="font-bold text-2xl">Game:{name}</CardHeader>
                    <CardContent className="text-xl text-blue-900">
                      <p>Library: {inLibrary}</p>
                      <p>Wishlist: {onWishlist}</p>
                      <p>Achievements: {achievements}</p>
                      <p>Completed: {isCompleted}</p>
                      <p>Rating: {rating}</p>
                      <div className="flex justify-center gap-15">
                      <Button className={"border rounded-b-sm bg-blue-700 text-white"}>Edit</Button>
                      <Button className={"border rounded-b-sm bg-red-700 text-white"}>Delete</Button>
                      </div>
                    </CardContent>
                </Card>
            </div>
        </main>
    )
}

export default GameCard