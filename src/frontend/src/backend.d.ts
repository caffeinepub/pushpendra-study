// @ts-nocheck
import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Chapter {
    id: bigint;
    content: string;
    subject: string;
    contentType: ContentType;
    class: bigint;
    name: string;
    teacher: string;
    videoUrl: string;
    medium: Medium;
}
export interface UserProfile {
    preferredMedium?: Medium;
    name: string;
    studentClass?: bigint;
}
export enum ContentType {
    video = "video",
    notes = "notes",
    sample_paper = "sample_paper",
    solutions = "solutions"
}
export enum Medium {
    hindi = "hindi",
    english = "english"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addChapter(chapterId: bigint | null, name: string, medium: Medium, contentType: ContentType, content: string, teacher: string, videoUrl: string, classNum: bigint, subject: string): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getChapter(id: bigint): Promise<Chapter | null>;
    getChaptersByClass(classNum: bigint): Promise<Array<Chapter>>;
    getChaptersByMedium(medium: Medium): Promise<Array<Chapter>>;
    getChaptersBySubject(subject: string): Promise<Array<Chapter>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    seedData(): Promise<void>;
}
