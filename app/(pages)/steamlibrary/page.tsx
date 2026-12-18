import GameCard from "@/components/GameCard";
import { getGame } from "@/dataservices/dataservices"


const steamLibrary =  async () => {

  const games = await getGame();



  return (
    <main>
         <h1 className="font-bold text-center text-white text-8xl m-20">Steam Library</h1>
        <div className="grid grid-cols-4 gap-10">
          
           
{               
                games.map((game, index) => (
                    <GameCard key={index} name={game.name} inLibrary={game.inLibrary} onWishlist={game.onWishlist} achievements={game.achievements} isCompleted={game.isCompleted}  rating={game.rating}/>
                ))
            }
           
        </div>
    </main>
  )
}

export default steamLibrary