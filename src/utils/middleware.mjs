import { users } from "./constants.mjs";

// PUT — full update
export const updateUser = (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).send({ msg: "Invalid ID" });

  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return res.status(404).send({ msg: "User not found" });

  users[index] = { id, ...req.body };

  res.send({ msg: "User updated successfully", user: users[index] });
};

// PATCH — partial update
export const patchUser = (req, res) => {
  const id = parseInt(req.params.id);

  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return res.status(404).send({ msg: "User not found" });

  users[index] = { ...users[index], ...req.body };

  res.send({ msg: "User partially updated", user: users[index] });
};
