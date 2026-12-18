"use client"
import GameCard from "@/components/GameCard";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { getGame } from "@/dataservices/dataservices";
import Image from "next/image";


interface CarouselGameProps {
  img: string;
  name: string;
}



export default async function Home() {

  const allGames = await getGame();


  return (
   
      <Carousel>
        <CarouselContent>
          
            {allGames.map((index, game) => (
              <CarouselItem key={index} name={game.name} inLibrary={game.inLibrary} onWishlist={game.onWishlist} achievements={game.achievements} isCompleted={game.isCompleted}  rating={game.rating}></CarouselItem>

            
                ))}
        

        </CarouselContent>
        <CarouselNext />
        <CarouselPrevious />
      </Carousel>
  

  );
}
