import ProfilePage from "./ProfilePage"

import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Профіль",
};

export default function page() {
    return (
        <>
            <ProfilePage></ProfilePage>
        </>
    )
}