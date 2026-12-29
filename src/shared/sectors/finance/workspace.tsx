import { createContext, useContext, useState, type ReactNode } from "react";
import type { SectionValues, FieldValues } from "./fields";

export interface HubApplication {
  sections: SectionValues;
  reference: string;
  status: "Draft" | "Submitted";
}
export interface WorkspaceRecord {
  id: string;
  values: FieldValues;
  updatedAt: string;
}
interface WorkspaceContext {
  applications: Record<string, HubApplication>;
  updateApplication: (hub: string, application: HubApplication) => void;
  records: Record<string, WorkspaceRecord[]>;
  saveRecord: (key: string, record: WorkspaceRecord) => void;
  history: string[];
}
const Context = createContext<WorkspaceContext | null>(null);
export function BeldiumWorkspaceProvider({ children }: { children: ReactNode }) {
  const [applications, setApplications] = useState<Record<string, HubApplication>>({});
  const [records, setRecords] = useState<Record<string, WorkspaceRecord[]>>({});
  const [history, setHistory] = useState<string[]>([]);
  const updateApplication = (hub: string, application: HubApplication) => {
    setApplications((previous) => ({ ...previous, [hub]: application }));
  };
  const saveRecord = (key: string, record: WorkspaceRecord) => {
    setRecords((previous) => ({
      ...previous,
      [key]: [record, ...(previous[key] ?? []).filter((item) => item.id !== record.id)],
    }));
    setHistory((previous) => [`${record.updatedAt} — ${key}: ${record.id} saved`, ...previous]);
  };
  return (
    <Context.Provider value={{ applications, updateApplication, records, saveRecord, history }}>
      {children}
    </Context.Provider>
  );
}
export function useWorkspace() {
  const context = useContext(Context);
  if (!context) throw new Error("Workspace provider is required");
  return context;
}
export function downloadJson(name: string, value: unknown) {
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(value, null, 2)], { type: "application/json" }),
  );
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  anchor.click();
  URL.revokeObjectURL(url);
}
