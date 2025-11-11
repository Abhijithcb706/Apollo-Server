const User = require('../models/User');

const resolvers = {
  Query: {
    users: async () => await User.find(),
    user: async (_, { id }) => await User.findById(id),
  },
  Mutation: {
    createUser: async (_, { name, email }) => {
      const newUser = new User({ name, email });
      return await newUser.save();
    },
    updateUser: async (_, { id, name, email }) => {
      return await User.findByIdAndUpdate(
        id,
        { name, email },
        { new: true }
      );
    },
    deleteUser: async (_, { id }) => {
      await User.findByIdAndDelete(id);
      return `User ${id} deleted`;
    },
  },
};

module.exports = resolvers;
