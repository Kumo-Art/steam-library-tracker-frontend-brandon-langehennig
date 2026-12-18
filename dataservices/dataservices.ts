import { newGame, Game, exsistingGame } from "@/types/types";

const baseURL = "https://brandonssteamlibrarytracker-g2bfg3aef6g3cadg.westus3-01.azurewebsites.net/api/games";

// GET function
export const getGame = async (): Promise<Game[]> => {
    const res = await fetch(baseURL);


    if(!res.ok) {
        throw new Error("Failed to get games");
    }


    const data: Game[] = await res.json();
    return data;
}

// POST function
export const addGame = async (newGame: newGame): Promise<Game> => {

    const res = await fetch(`${baseURL}/add`,{
         method: "POST",
         headers: {
            "Content-Type": "application/json"
         },

         body: JSON.stringify(newGame)
    });

    if(!res.ok){
        throw new Error("Game wasn't added to database.")
    }

    const data: Game = await res.json();
    return data;
}


// PUT function

export const editGame = async (id: number, exsistingGame: exsistingGame): Promise<Game> => {
    
    const res = await fetch(`${baseURL}/update/${id}`,{
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(exsistingGame)
    });

    if(!res.ok){
        throw new Error("Game wasn't updated.");
    }
       const createdGame: Game = await res.json();
       return createdGame;
}


// DELETE function


export const deleteGame = async (id: number): Promise<boolean> => {
    

   try {

const res = await fetch(`${baseURL}/delete/${id}`,{
        method: "DELETE",
        headers: {
            "Content-Type": "application/json"
        },

    });

    if(!res.ok){
        throw new Error("Failed to delete game.");
    }
       return true;
    
   } catch (error) {
     console.error("Error deleting game", error);
     return false;
   }





    

}