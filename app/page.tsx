
import GameCard from "@/components/GameCard";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { getGame } from "@/dataservices/dataservices";
import { steamImg } from "@/dataservices/images";
import Image from "next/image";

interface CarouselCardProps {
  name: string;
    inLibrary: boolean;
    onWishlist: boolean;
    achievements: number;
    isCompleted: boolean;
    rating: number;
}




export default async function Home({name, inLibrary, onWishlist, achievements, isCompleted, rating}: CarouselCardProps) {

  const games = await getGame();


  return (
    <main>
      <h1 className="font-bold text-center text-8xl">Brandon's Games</h1>
      <Carousel className="w-300 ml-15 mt-20">
        <CarouselContent>
          {
            games.map((game) => (
                <CarouselItem key={game.name} className="basis-1/8">
              <Card className="w-50 h-50">
                    <Image
                       src={steamImg}
                       alt="steam icon"
                       width={1000}
                       height={1000}
                       className="w-30 h-30"  
                    
                    >


                    </Image>
                    <CardHeader className="font-bold text-2xl">{game.name}</CardHeader>
                    <CardContent className="text-xl text-blue-900">
                      
                      <div className="flex justify-center gap-15">
                     
                      </div>
                    </CardContent>
                </Card>
            </CarouselItem>
            ))
           
          }




        </CarouselContent>
        <CarouselNext />
        <CarouselPrevious />
      </Carousel>

    </main>
  );
}
