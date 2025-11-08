const Joi = require("joi");
const express = require("express");

const router = express.Router();

const userInfor = [
  {
    id: 1,
    name: "Nyima",
    surname: "Fofana",
    email: "nyima@gmail.com",
    message: "kkkkkkkkkk",
  },
  {
    id: 2,
    name: "Mariama",
    surname: "Bah",
    email: "bah@gmail.com",
    message: "aaaaaaaaaa",
  },
  {
    id: 3,
    name: "Mariam",
    surname: "Baldeh",
    email: "baldeh@gmail.com",
    message: "hhhhhhhhhhh",
  },
];

// get all users
router.get("/api/bookings", (req, res) => {
  res.send(userInfor);
});

// get user by id
router.get("/api/bookings/:id", (req, res) => {
  const user = userInfor.find((u) => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).send("No user with that id exist");

  res.send(user);
});

// validation function
const ValidateData = (data) => {
  schema = Joi.object({
    name: Joi.string().min(3).required(),
    surname: Joi.string().min(3).required(),
    email: Joi.string().email().required(),
    message: Joi.string().min(5).required(),
  });
  return (result = schema.validate(data, { abortEarly: false }));
};

// create user
router.post("/api/bookings", (req, res) => {
  // validating user
  const { error } = ValidateData(req.body);
  if (error) return res.status(400).send(error.message);

  const newUser = {
    id: userInfor.length + 1,
    name: req.body.name,
    surname: req.body.surname,
    email: req.body.email,
    message: req.body.message,
  };
  userInfor.push(newUser);
  res.send(newUser);
});

// update a user
router.put("/api/bookings/:id", (req, res) => {
  const updateUser = userInfor.find((u) => u.id === parseInt(req.params.id));

  // if (!updateUser)
  //   return res.status(404).send("User with that id does not exist");
  //  validate
  const { error } = ValidateData(req.body);
  if (error) res.status(400).send(error.message);

  (updateUser.name = req.body.name), (updateUser.surname = req.body.surname);
  (updateUser.email = req.body.email), (updateUser.message = req.body.message);
  res.send(updateUser);
});

// delete user
router.delete("/api/bookings/:id", (req, res) => {
  const deleteUser = userInfor.find((u) => u.id === parseInt(req.params.id));

  if (!deleteUser) {
    return res
      .status(404)
      .send("Cannot delete user because that id does not exist");
  }

  // const userIndex = userInfor.filter((pre) => pre.id !== req.params.id);
  const userIndex = userInfor.indexOf(deleteUser);
  userInfor.splice(userIndex, 1);
  res.send(deleteUser);
});

// module.exports = router;
module.exports = { router, userInfor };
