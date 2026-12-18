"use client"

import { addGame } from "@/dataservices/dataservices";
import { Game, newGame } from "@/types/types";
import { SubmitEvent, useState } from "react"

const GameForm = () => {


   const [games, setGames] = useState<Game[]>([]);

   const [name, setName] = useState<string>("");

   const [library, setLibrary] = useState<boolean>(false);

   const [wishlist, setWishlist] = useState<boolean>(false);

   const [achievements, setAchievements] = useState<number>(0);

   const [completed, setCompleted] = useState<boolean>(false);

   const [rating, setRating] = useState<number>(0);

   const handleSubmit = async (event: SubmitEvent<HTMLFormElement>):Promise<void> => {
            event.preventDefault();

               const games: newGame = {
                name: name,
                inLibrary: library,
                onWishlist: wishlist,
                achievements: achievements,
                isCompleted: completed,
                rating: rating
            }

            try {

              const savedGame = await addGame(games);
              console.log(savedGame);
              
            } catch (error) {
              console.error("Couldn't add game.")
            }
   }











  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 w-100 ml-110 gap-4">
      <label>
        Game:
       <input 
            type="text"
            placeholder="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            className="rounded border border-gray-300 px-3 py-2"
         />
         </label>
         <label>
         <input 
            type="checkbox"
            placeholder="in Library"
            checked={library}
            onChange={(event) => setLibrary(event.target.checked)}
            
            className="rounded border border-gray-300 px-3 py-2"
         />
         In Library
         </label>
         <label>
         <input 
            type="checkbox"
            checked={wishlist}
            onChange={(event) => setWishlist(event.target.checked)}
            
            className="rounded border border-gray-300 px-3 py-2"
         />
         On Wishlist
         </label>
         <label>
          Achievements:
          <input 
            id="quantity"
            type="number"
            placeholder="how many achievements"
            value={achievements}
            onChange={(event) => setAchievements(event.target.valueAsNumber)}
            required
            className="rounded border border-gray-300 px-3 py-2"
         />
         </label>
         <label>
         <input 
            type="checkbox"
            placeholder="is completed"
            checked={completed}
            onChange={(event) => setCompleted(event.target.checked)}
            
            className="rounded border border-gray-300 px-3 py-2"
         />
         Is Completed
         </label>
         <label>
          Rating:
         <input 
            id="quantity"
            type="number"
            placeholder="rate the game"
            value={rating}
            onChange={(event) => setRating(event.target.valueAsNumber)}
            required
            className="rounded border border-gray-300 px-3 py-2"
         />
         </label>
      <button type="submit">Add Game</button>
    </form>
  )
}

export default GameForm