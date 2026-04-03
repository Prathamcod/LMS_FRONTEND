import mongoose from "mongoose";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const getMongoHelpMessage = (error) => {
  const message = String(error?.message || "");

  if (
    error?.code === "ECONNREFUSED" &&
    String(error?.hostname || "").startsWith("_mongodb._tcp.")
  ) {
    return "DNS SRV lookup failed. Use MONGO_URI_DIRECT fallback, check DNS/firewall/VPN, or retry network.";
  }

  if (
    message.includes("whitelisted") ||
    message.includes("IP that isn't whitelisted") ||
    message.includes("ReplicaSetNoPrimary")
  ) {
    return "MongoDB Atlas rejected network access. Add your current IP in Atlas Network Access allowlist.";
  }

  if (
    message.includes("Authentication failed") ||
    message.includes("bad auth") ||
    message.includes("auth failed")
  ) {
    return "MongoDB authentication failed. Verify username/password and database user permissions.";
  }

  if (message.includes("ENOTFOUND") || message.includes("EAI_AGAIN")) {
    return "DNS host resolution failed. Check internet connection and DNS settings.";
  }

  return "Unknown MongoDB connection error. Check URI format, Atlas status, and network policies.";
};

const connectWithRetry = async (uri, label, attempts = 2) => {
  let lastError = null;

  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 10000,
      });
      console.log(`MongoDB connected using ${label}`);
      return;
    } catch (error) {
      lastError = error;
      const hint = getMongoHelpMessage(error);
      console.warn(
        `MongoDB connect failed via ${label} (attempt ${attempt}/${attempts}). ${hint}`
      );

      if (attempt < attempts) {
        await wait(1500);
      }
    }
  }

  throw lastError;
};

export const connectDatabase = async () => {
  const mongoUri = process.env.MONGO_URI;
  const mongoUriDirect = process.env.MONGO_URI_DIRECT;

  if (!mongoUri) {
    throw new Error("MONGO_URI is missing in environment variables");
  }

  const retryCount = Number(process.env.DB_CONNECT_RETRIES || 2);

  try {
    await connectWithRetry(mongoUri, "SRV URI", retryCount);
    return;
  } catch (error) {
    const isSrvDnsFailure =
      error?.code === "ECONNREFUSED" &&
      String(error?.hostname || "").startsWith("_mongodb._tcp.");

    if (!isSrvDnsFailure || !mongoUriDirect) {
      const hint = getMongoHelpMessage(error);
      console.error(`MongoDB startup failed. ${hint}`);
      throw error;
    }

    console.warn("SRV DNS failed. Retrying with direct MongoDB URI fallback...");

    try {
      await connectWithRetry(mongoUriDirect, "direct URI fallback", retryCount);
    } catch (fallbackError) {
      const hint = getMongoHelpMessage(fallbackError);
      console.error(`MongoDB startup failed after fallback. ${hint}`);
      throw fallbackError;
    }
  }
};
