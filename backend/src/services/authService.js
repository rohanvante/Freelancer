const prisma = require('../config/prisma');
const bcrypt = require('bcryptjs');

const authService = {
  /**
   * Registers a new user and saves them to the database.
   * @param {Object} userData - The user data, including email, password, and role.
   * @returns {Promise<Object>} The newly created user object, excluding the password hash.
   */
  async registerUser(userData) {
    const { email, password, role } = userData;

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });
    if (existingUser) {
      throw new Error('User with that email already exists.');
    }

    // Hash the password for security
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // Create the new user in the database
    const newUser = await prisma.user.create({
      data: {
        email,
        passwordHash,
        role,
      },
    });

    // Exclude passwordHash from the returned user object
    const { passwordHash: _, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
  },

  /**
   * Authenticates a user and returns their data.
   * @param {string} email - The user's email.
   * @param {string} password - The plain text password.
   * @returns {Promise<Object>} The user object if authentication is successful.
   */
  async loginUser(email, password) {
    const user = await prisma.user.findUnique({
      where: { email },
    });
    if (!user) {
      throw new Error('Invalid email or password.');
    }

    // Compare the provided password with the stored hash
    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      throw new Error('Invalid email or password.');
    }

    // Exclude passwordHash from the returned user object
    const { passwordHash: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  },
};

module.exports = authService;

