import mongoose from "mongoose";
export const connectDb = async () => {
  try {
    await mongoose.connect("mongodb://GreatStack:202001@ac-cpuaeul-shard-00-00.6x9zjmm.mongodb.net:27017,ac-cpuaeul-shard-00-01.6x9zjmm.mongodb.net:27017,ac-cpuaeul-shard-00-02.6x9zjmm.mongodb.net:27017/food-del?ssl=true&replicaSet=atlas-t50sbc-shard-0&authSource=admin&appName=Cluster0");
    console.log("DB connected");
  } catch (error) {
    console.log("DB connection error:", error);
  }
};