import * as vscode from "vscode";
import { output } from "./extension";

function log(severity: string, text: string) {
    const string = `[${severity}] ${text}`;
    if (output != null) {
        output.appendLine(string);
    } else {
        console.log(string);
    }
}

export class Log {
    static info(text: string) {
        log("INFO", text);
    }
    static warn(text: string, ...items: string[]): Thenable<string | undefined> {
        log("WARN", text);
        return vscode.window.showWarningMessage(text, ...items);
    }
    static error(text: string, ...items: string[]): Thenable<string | undefined> {
        log("ERROR", text);
        return vscode.window.showErrorMessage(text, ...items);
    }
}