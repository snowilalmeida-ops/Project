import { ContactHero } from "../ContactHero.jsx";
import { ContactForm } from "../ContactForm.jsx";
import { ContactInfo } from "../ContactInfo.jsx";
import { ContactMap } from "../ContactMap.jsx";

export function Contact() {
    return (
        <>
            <ContactHero />
            <ContactInfo />
            <ContactForm />
            <ContactMap />
        </>
    );
}