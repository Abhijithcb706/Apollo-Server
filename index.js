// // index.js
// import { ApolloServer } from '@apollo/server';
// import { startStandaloneServer } from '@apollo/server/standalone';

// // 1️⃣ Define your GraphQL schema
// const typeDefs = `#graphql
//   type Query {
//     hello: String
//   }
// `;

// // 2️⃣ Define your resolvers
// const resolvers = {
//   Query: {
//     hello: () => 'Hello, GraphQL with Apollo Server!in MERN STACK',
//   },
// };

// // 3️⃣ Create and start the server
// const server = new ApolloServer({
//   typeDefs,
//   resolvers,
// });

// const { url } = await startStandaloneServer(server, {
//   listen: { port: 4000 },
// });

// console.log(`🚀 Server ready at: ${url}`);

const { ApolloServer } = require('apollo-server');
const mongoose = require('mongoose');
require('dotenv').config();

const typeDefs = require('./schema/typeDefs');
const resolvers = require('./schema/resolvers');

const startServer = async () => {
  const server = new ApolloServer({ typeDefs, resolvers });

  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected');

    const { url } = await server.listen({ port: process.env.PORT || 4000 });
    console.log(`Server running at ${url}`);
  } catch (err) {
    console.error(err);
  }
};

startServer();
