import { insertRow } from "../utils/supabase.util";

export const getUserByClerkId = async (clerkUserId) => {
  return await selectRows("users", {
    clerk_user_id: {
      op: "eq",
      value: clerkUserId,
    },
  });
};

export const createUser = async (userData) => {
  return await insertRow("users", userData);
};
