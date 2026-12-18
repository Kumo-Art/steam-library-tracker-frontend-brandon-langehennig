export interface Game {
    id: number;
    name: string;
    inLibrary: boolean;
    onWishlist: boolean;
    achievements: number;
    isCompleted: boolean;
    rating: number;

}



export interface newGame {
    name: string;
    inLibrary: boolean;
    onWishlist: boolean;
    achievements: number;
    isCompleted: boolean;
    rating: number;
}

export interface exsistingGame {
     name: string;
    inLibrary: boolean;
    onWishlist: boolean;
    achievements: number;
    isCompleted: boolean;
    rating: number;
}

export interface steamImage {
    img: string;
}