import get_db_connection from "../server-querys/db.js";
import nodemailer from "nodemailer";
import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// create json web token with EMAIL
function sign_token({ email }) {
  return jwt.sign({ email }, process.env.PRIVATE_KEY, {
    expiresIn: "30d",
  });
}

export async function register(req, res) {
  try {
    // get the db connection to execute SQL queries
    const connection = await get_db_connection();
    const { username, email, password, re_password, address } = req.body;
    console.log(
      "username: ",
      username,
      "\npassword: ",
      password,
      "\nemail: ",
      email,
      "\naddress: ",
      address
    );
    if (
      username === "" ||
      email === "" ||
      password === "" ||
      re_password === "" ||
      address === ""
    ) {
      return res.status(400).json({
        msg: "Please enter a valid credinitials",
      });
    }

    // validate fields
    if (username.length < 1) {
      return res.status(400).json({
        msg: "Please enter a valid username",
      });
    }
    if (!validator.isEmail(email)) {
      return res.status(400).json({ msg: "Try another cridintials" });
    }
    if (password.length < 8 || password !== re_password) {
      return res.status(400).json({ msg: "Try another cridintials" });
    }
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "hussayn369@gmail.com",
        pass: process.env.PASSWORD_G,
      },
    });

    const [rows] = await connection.execute(
      `SELECT * FROM users WHERE email = ?`,
      [email]
    );

    console.log(rows);

    // check if email already exists
    if (rows.length > 0) {
      return res.status(400).json({ msg: "Email already exists" });
    }
    // hash the password
    const hashed_password = await bcrypt.hash(password, 10);

    // insert data to the database
    await connection.execute(
      "INSERT INTO users(username , email , password, address) values(?,?,?,?)",
      [username, email, hashed_password, address]
    );

    const Web_token = sign_token({ email });

    //const code = Math.floor(1000000 + Math.random() * 900000); // generate opt code
    // check if email is real
    const info = await transporter.sendMail({
      from: "Hussayn",
      to: email,
      subject: "Blendo Verfication",
      html: `<h1>Welcome to Blendo!</h1>`,
    });
    if (!info.accepted) {
      return res.status(400).json({
        msg: "Please enter a valid credinitials",
      });
    }

    return res.status(201).json({
      msg: "Account created",
      token: Web_token,
      username: username,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Internal server error" });
  }
}

export async function login(req, res) {
  try {
    const connection = await get_db_connection();

    const { email, password } = req.body;

    if (email === "" || password === "") {
      return res.status(400).json({
        msg: "Please enter a valid credinitials",
      });
    }

    const [isUserExist] = await connection.execute(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );
    if (!isUserExist.length > 0) {
      return res.status(400).json({
        msg: "Please enter a valid credinitials",
      });
    }
    const compare_password = await bcrypt.compare(
      password,
      isUserExist[0]?.password
    );

    if (!compare_password) {
      return res.status(400).json({
        msg: "Please enter a valid credinitials",
      });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "hussayn369@gmail.com",
        pass: process.env.PASSWORD_G,
      },
    });
    // to get user's data
    const [row] = await connection.execute(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (row.length < 1 || !row[0].email) {
      return res.status(400).json({
        msg: "Please enter a valid credinitials",
      });
    }

    // to notice the user that he logged in
    const info = await transporter.sendMail({
      from: "hus",
      to: email,
      subject: "Login request",
      html: `<h2>You have logged in</h2>`,
    });
    if (!info.accepted) {
      return res.status(400).json({
        msg: "Please enter a valid credinitials",
      });
    }
    // generate jwt
    const Web_token = sign_token({ email });

    return res.status(200).json({
      msg: "Logged in successfuly",
      token: Web_token,
      username: row[0]?.username,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Internal server error" });
  }
}

// reset password steps


// step 1
export async function reset_password_checker(req, res) {
  try {
    const connection = await get_db_connection();
    const { email } = req.body;
    if (email === "") {
      return res.status(400).json({
        msg: "Please enter a valid email",
      });
    }
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "hussayn369@gmail.com",
        pass: process.env.PASSWORD_G,
      },
    });
    const code = Math.floor(100000 + Math.random() * 900000); // generate opt code
    const info = await transporter.sendMail({
      from: "Hussayn",
      to: email,
      subject: "Blendo Verfication",
      html: `<h1>Welcome to Blendo!</h1><p>Reset password code : <strong>${code}</strong></p>`,
    });
    await connection.execute(
      "INSERT INTO reset_codes(email,code) values(?,?)",
      [email, code]
    );
    if (!info.accepted) {
      return res.status(400).json({
        msg: "Please enter a valid credinitials",
      });
    }

    return res.status(200).json({
      msg: "Check Your Email",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Internal server error" });
  }
}
// reset password step2
export async function code_conformation(req, res) {
  try {
    const { otp, email } = req.body;
    const db = await get_db_connection();
    const [row] = await db.execute(
      "SELECT * from reset_codes WHERE email = ?",
      [email]
    );

    console.log(row[0]?.code)

    if (row.length === 0) {
      return res.status(400).json({ msg: "No reset code found" });
    }
    if (!row[0].code) {
      return res.status(400).json({
        msg: "Error occured, Please try again",
      });
    }
    console.log(otp !== row[0].code)
    console.log(otp, "" , row[0].code)
    if (otp.toString() !== row[0].code.toString()) {
      return res.status(400).json({
        msg: "Code not valid",
      });
    }

    return res.status(200).json({
      msg: "Done.",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Internal server error" });
  }
}

// reset password step3
export async function reset_password_conformation(req, res) {
  try {
    const { new_password, re_new_password, email } = req.body;
    const connection = await get_db_connection();

    if (new_password === "" || re_new_password === "") {
      return res.status(400).json({
        msg: "Please enter a valid credinitials",
      });
    }
    if (new_password !== re_new_password) {
      return res.status(400).json({
        msg: "Please enter a valid password",
      });
    }

    const hashed_password = await bcrypt.hash(new_password, 10);
    await connection.execute("UPDATE users SET password = ? WHERE email = ? ", [
      hashed_password,
      email,
    ]);
    await connection.execute("DELETE FROM reset_codes WHERE email = ?", [
      email,
    ]);

    return res.status(200).json({
      msg: "Password updated successfuly",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Internal server error" });
  }
}
