const UserModel = require(''../models/UserModel'');

class User {
  constructor(username, password) {
    this.username = username;
    this.password = password;
  }

  async register() {
    const existingUser = await UserModel.findOne({ username: this.username });
    if (existingUser) {
      throw new Error(''Username already exists'');
    }

    const newUser = new UserModel({
      username: this.username,
      password: this.password
    });

    await newUser.save();
    return ''User registered successfully'';
  }

  async login() {
    const user = await UserModel.findOne({ username: this.username, password: this.password });

    if (!user) {
      throw new Error(''Invalid username or password'');
    }

    return user;
  }
}

module.exports = User;
