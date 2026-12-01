import { Users } from "./users.model.js";
import { Movies } from "./movies.model.js";
import { Comments } from "./comments.model.js";
import { Watchlist } from "./watchlist.model.js";

const models ={
    Users,
    Movies,
    Comments,
    Watchlist
}

Object.keys(models).forEach(modelName  => {
    if(models[modelName].associate){
        models[modelName].associate(models)
    }
})
              
export {Users,Movies,Comments,Watchlist}