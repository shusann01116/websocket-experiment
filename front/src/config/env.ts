import * as z from "zod";
import "dotenv/config";

const createEnv = () => {
  const EnvSchema = z.object({
    WS_URL: z.string(),
  });

  const envVars = {
    WS_URL: process.env.NEXT_PUBLIC_WS_URL,
  };

  const parsedEnv = EnvSchema.safeParse(envVars);

  if (!parsedEnv.success) {
    throw new Error(
      `Invalid env provided.
The following variables are missing or invalid:
${z.treeifyError(parsedEnv.error).errors.join("\n")}`,
    );
  }

  return parsedEnv.data ?? {};
};

export const env = createEnv();
