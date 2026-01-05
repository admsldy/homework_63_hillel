import { randomUUID } from 'crypto';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const users = [];

const getUsersHandler = (req, res) => {
    res.render('pug/users', { title: 'Users', users });
};

const postUsersHandler = (req, res) => {
    res.status(201).send('Post users route');
};

const getUserByIdHandler = (req, res) => {
    const userId = req.params.userId;
    const user = users.find(u => u.id === userId);
    if (!user) {
        return res.status(404).send('User not found');
    }

    res.render('pug/user-details', {
        title: 'User details',
        user
    });
};

const putUserByIdHandler = (req, res) => {
    res.status(200).send(`Put user by Id route: ${req.params.userId}`);
};


const deleteUserByIdHandler = (req, res) => {
    const { userId } = req.params;
    if (userId === 'non-existent-id') {
        return res.status(404).send('Not Found');
    }
    res.status(204).send();
};

const signUp = async (req, res) => {
    const { email, password, name, phone } = req.body;
    const user =  users.find(user => user.email.toString() === email.toString());

    if (user) {
        return res.status(400).json({error:`Email already exists`});
    }

    const hash = await bcrypt.hash(password, 10);

    const newUser = {
        id: randomUUID(),
        name: name,
        email: email,
        phone: phone,
        password: hash
    }

    users.push(newUser);

    return res.status(201).json({data: newUser});
}

const login = async (req, res) => {
    const { email, password } = req.body;
    const user =  users.find(user => user.email.toString() === email.toString());

    if (!user) {
        return res.status(400).json({ error: `Invalid credentials` });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        return res.status(400).json({error: `Invalid credentials`});
    }
    const token = jwt.sign({
        id: user.id
    },
      process.env.JWT_SECRET,
      {
          expiresIn: '1h',
      }
    )
    res.cookie('token', token, {
        httpOnly: true,
        maxAge: 60*60*1000
    });

    return res.status(200).json({ data: user });

}


export {
    getUsersHandler,
    postUsersHandler,
    getUserByIdHandler,
    putUserByIdHandler,
    deleteUserByIdHandler,
    signUp,
    login,
};