import { ApolloServer } from "@apollo/server";
import todoResolver from "../module/todo/todoResolver.js";
import { todoSchema } from "../module/todo/todoSchema.js";
export const apolloServer = new ApolloServer({
    typeDefs: todoSchema,
    resolvers: todoResolver
});
