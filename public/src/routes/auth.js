const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');

const router = express.Router();
const prisma = new PrismaClient();

// REGISTER
router.post('/register', async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    // Check if user exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = await prisma.user.create({
      data: {
        fullName,
        email,
        password: hashedPassword,
        avatar: fullName.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)
      }
    });

    // Generate token
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      token,
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        avatar: user.avatar,
        role: user.role
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

/// LOGIN
// LOGIN
router.post('/login', async (req, res) => {
try {
const { email, password } = req.body;

```
const user = await prisma.user.findUnique({
  where: { email }
});

if (!user) {
  return res.status(400).json({ error: 'Invalid credentials' });
}

const validPassword = await bcrypt.compare(password, user.password);

if (!validPassword) {
  return res.status(400).json({ error: 'Invalid credentials' });
}

const token = jwt.sign(
  { id: user.id, email: user.email },
  process.env.JWT_SECRET,
  { expiresIn: '7d' }
);

res.json({
  token,
  user: {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    avatar: user.avatar,
    role: user.role
  }
});
```

} catch (err) {
console.error(err);
res.status(500).json({ error: 'Server error' });
}
});

// GET CURRENT USER
router.get('/me', require('../middleware/auth').authenticateToken, async (req, res) => {
try {
const user = await prisma.user.findUnique({
where: { id: req.user.id },
select: {
id: true,
fullName: true,
email: true,
avatar: true,
role: true
}
});

```
res.json(user);
```

} catch (err) {
res.status(500).json({ error: 'Server error' });
}
});

module.exports = router;
