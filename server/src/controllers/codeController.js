import vm from "node:vm";

export const executeStudentCode = async (req, res, next) => {
  try {
    const { code } = req.body;

    if (!code || typeof code !== "string") {
      return res.status(400).json({ message: "Code is required" });
    }

    const outputLogs = [];
    const context = vm.createContext({
      console: {
        log: (...args) => outputLogs.push(args.map(String).join(" ")),
      },
      Math,
      Date,
    });

    const script = new vm.Script(code);
    script.runInContext(context, { timeout: 1000 });

    return res.status(200).json({
      result: outputLogs.join("\n") || "Code executed successfully",
    });
  } catch (error) {
    next(error);
  }
};
