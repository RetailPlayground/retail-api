import express from "express";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import { queryResolvers } from "../graphql/resolvers/queryResolvers";

const typeDefs = `#graphql
  type Product {
    id: ID!
    name: String!
    price: Float!
  }

  type Query {
    hello: String!
    products: [Product!]!
  }
`;

const resolvers = {
  Query: queryResolvers,
};

export async function createApp() {
  const app = express();
  const apolloServer = new ApolloServer({ typeDefs, resolvers });

  await apolloServer.start();

  app.use("/graphql", express.json(), expressMiddleware(apolloServer));

  return app;
}
