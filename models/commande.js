const mongoose=require("mongoose");
const schema=mongoose.Schema;

const commandeSchema = new schema({
    username: String,
    productname:String,
    date:String,
    price:Number
  });


  const Commande = mongoose.model('Commande', commandeSchema);

module.exports=Commande;