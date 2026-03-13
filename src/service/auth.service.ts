import bcrypt from "bcryptjs";
import { db } from "../db";
import { users } from "../db/schema";
import { eq } from "drizzle-orm";
import { signToken } from "../utils/jwt";

export const registerUser = async (data: {
  email: string;
  password: string;
  name: string;
}) => {
  // 1. Check if user exists
  const existingUser = await db
    .select()
    .from(users)
    .where(eq(users.email, data.email));

  if (existingUser.length > 0) {
    throw new Error("User already exists");
  }

  // 2. Hash password
  const hashPassword = await bcrypt.hash(data.password, 10);

  // 3. Insert user
  const [user] = await db
    .insert(users)
    .values({
      email: data.email,
      password: hashPassword,
      name: data.name,
    })
    .returning({
      id: users.id,
      email: users.email,
      name: users.name,
      role: users.role,
      createdAt: users.createdAt,
    });

  return user;
};

export const loginUser = async (data: {
  email: string;
  password: string
}) => {
  // 1. find User
  const result = await db
  .select()
  .from(users)
  .where(eq(users.email, data.email))

  const user = result[0]
  if (!user) {
    throw new Error("Invalid Credentials")
  }

  //2. Compare password
  const isMatch = await bcrypt.compare(data.password, user.password)
  if (!isMatch) {
    throw new Error("Invalid Credentials")
  }

  // 3. Creat JWT
  const token = signToken({
    id: user.id,
    role: user.role,
  })

  // 4. Return token + safe user
  return {
    token, 
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    }
  }
}
