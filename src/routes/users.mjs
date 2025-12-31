import { Router } from "express";
import { users } from "../utils/constants.mjs";
import { checkSchema, validationResult } from "express-validator";
import { validationSchema } from "../utils/validationSchema.mjs";
import { updateUser, patchUser } from "../utils/middleware.mjs";


const router = Router();

// GET all users OR filtered users (with cookie check)

router.get("/", (req, res) => {
  console.log(req.cookies);

  // Cookie authentication
  if (req.cookies.user !== "admin") {
    return res.status(401).send({ msg: "Unauthorized Access you dont have right cookie" });
  }
 const { filter, value } = req.query;

  // If no filter/value → return all users
  if (!filter || !value) {
    return res.send({ users });
  }

  // Check if filter key exists in user object
  if (!users[0][filter]) {
    return res.status(400).send({ msg: "Invalid filter" });
  }
  // Filter users
  const result = users.filter(user =>
    user[filter].toLowerCase().includes(value.toLowerCase())
  );

  return res.send(result);
});
/* ---------------------------------------------------------------------------------------------------------------------------------- */
// GET user by ID
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const found = users.find((u) => u.id === id);
  res.send(found || { msg: "User not found" });
});
/* ---------------------------------------------------------------------------------------------------------------------------------- */
// POST user
router.post("/", checkSchema(validationSchema), (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const newUser = { id: users.length + 1, ...req.body };
  users.push(newUser);

  res.status(201).send(newUser);
});
/* ---------------------------------------------------------------------------------------------------------------------------------- */

// DELETE user
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = users.findIndex((u) => u.id === id);

  if (index === -1) return res.status(404).send({ msg: "User not found" });

  users.splice(index, 1);

  res.send({ msg: "User deleted successfully" });
});
/* ---------------------------------------------------------------------------------------------------------------------------------- */

// PUT
router.put("/:id", updateUser);

// PATCH
router.patch("/:id", patchUser);

export default router;
