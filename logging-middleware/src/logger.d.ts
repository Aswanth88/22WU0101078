export type StackName = "backend" | "frontend";
export type LevelName = "debug" | "info" | "warn" | "error" | "fatal";
export declare function sendLog(stack: StackName, level: LevelName, pkg: string, message: string): Promise<void>;
//# sourceMappingURL=logger.d.ts.map