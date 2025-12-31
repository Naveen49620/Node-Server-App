import express from "express";
import userRouter from "./routes/users.mjs";
import cookieParser from "cookie-parser";
import session from "express-session";
import { Strategy as LocalStrategy } from "passport-local";

const app = express();
const PORT = 3000;
app.use(passport.initialize());
app.use(passport.session());
app.use(cookieParser());
app.use(express.json());

// session
app.use(session({
  secret: "secretKey",
  resave: false,
  saveUninitialized: true,
  cookie: { maxAge: 60000 * 60 }
}));

// routes
app.use("/api/users", userRouter);

app.get('/', (req, res) => {
  res.cookie('user', 'admin', { maxAge: 6000 * 60 });

  req.session.visited = true;

  req.sessionStore.get(req.sessionID, (err, sessionData) => {
    if (err) {
      console.error(err);
    } else {
      console.log(sessionData);
    }

    console.log(req.sessionID);
    res.send({ msg: "ROOT URL" });
  });
});   // <-- THIS was missing
/* ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- */
passport.use(
  new LocalStrategy((username, password, done) => {
    const user = users.find(
      (u) => u.user_name === username && u.password == password
    );

    if (!user) return done(null, false);

    return done(null, user);
  })
);

// SERIALIZE
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// DESERIALIZE
passport.deserializeUser((id, done) => {
  const user = users.find((u) => u.id === id);
  done(null, user);
}); 

app.post("/login",
  passport.authenticate("local"),
  (req, res) => {
    res.send({ msg: "Login successful", user: req.user });
  }
);

/* ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- */ 
app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
