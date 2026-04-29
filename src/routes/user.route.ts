import { Router } from "express";

const router = Router();

router.get("/all", (req, res) => {
  res.send([]);
});

router.post("/create", (req, res) => {
  const { id, name, email }: { id: Number; name: String; email: String } =
    req.body;

  res.send({ message: "user create", user: { id, name, email } });
});

export default router;
