import { supabase } from "./supabase";

export async function createUser(newUser) {
  const { data: userData, error: userError } = await supabase
    .from("users")
    .insert([newUser])
    .single();
  if (userError) {
    console.error(userError);
    throw new Error("User could not be created");
  }

  return userData;
}

export async function getUser(email) {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("email", email)
    .single();

  return data;
}

export async function updateUser(id, updatedFields) {
  const { data, error } = await supabase
    .from("users")
    .update(updatedFields)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("User could not be updated");
  }
  return data;
}
