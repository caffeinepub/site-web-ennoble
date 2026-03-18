import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactMessage {
    name: string;
    message: string;
    phoneNumber: string;
}
export interface backendInterface {
    submitContactMessage(name: string, number: string, message: string): Promise<void>;
    viewContactMessages(): Promise<Array<ContactMessage>>;
}
