
import ContentPage from "@/components/website/content-page";

export default function AboutPage() {
    return (
        <ContentPage
            eyebrow="About the company"
            title="Focused on manufacturing. Built around customer requirements."
            description="Learn about our manufacturing approach, project coordination and commitment to understanding each customer's requirements."
            image="https://images.unsplash.com/photo-1581092160562-40aa08e78837"
            imageAlt="Industrial engineering team"
            breadcrumb="About"
            sectionTitle="A connected approach to manufacturing"
            sectionDescription="From understanding product requirements to planning materials, coordinating production and preparing customer deliveries, our workflow is designed to connect every stage."
            cards={[
                {
                    title: "Customer-focused planning",
                    description: "Understand drawings, specifications, quantities and application needs before defining a manufacturing approach.",
                    points: ["Requirement review", "Specification coordination", "Quotation planning"],
                },
                {
                    title: "Structured manufacturing",
                    description: "Connect material availability, production planning and inspection processes.",
                    points: ["Material planning", "Production coordination", "Quality checkpoints"],
                },
                {
                    title: "Order visibility",
                    description: "Keep order information, dispatch details and customer communication organized.",
                    points: ["Order status", "Dispatch coordination", "Delivery updates"],
                },
            ]}
        />
    );
}
