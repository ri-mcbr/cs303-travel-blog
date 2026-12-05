// written by Teague
// checks what the user typed into the entry editor
import type { EntryInput } from "@/type/EntryInput";

export default function checkEntryInput(input: EntryInput): string {
    if (input.placeName.trim() === "") {
        return "Please enter a place name";
    }

    if (Number.isNaN(input.lat) || input.lat < -90 || input.lat > 90) {
        return "Latitude must be a number between -90 and 90";
    }
    if (Number.isNaN(input.lng) || input.lng < -180 || input.lng > 180) {
        return "Longitude must be a number between -180 and 180";
    }

    // visit date optional
    if (input.visitDate !== "" && Number.isNaN(new Date(input.visitDate).getTime())) {
        return "That visit date isn't valid";
    }

    if (input.description.length > 5000) {
        return "Description too long (5000 chars max)";
    }

    return "";
}
