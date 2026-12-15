
import ContentPage from "@/components/website/content-page";

export default function IndustriesPage() {
    return (
        <ContentPage
            eyebrow="Industries served"
            title="Manufacturing solutions across industrial applications."
            description="Explore example industry segments and application areas that can be configured around actual products and manufacturing capabilities."
            image="https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf"
            imageAlt="Industrial production environment"
            breadcrumb="Industries"
            sectionTitle="Application-led manufacturing"
            sectionDescription="These are illustrative target segments, not a claim of existing customers or completed projects."
            cards={[
                {
                    title: "Industrial Equipment",
                    description: "Components, frames and fabricated parts for industrial equipment applications.",
                },
                {
                    title: "Automotive & Mobility",
                    description: "Manufacturing components and assemblies based on defined technical requirements.",
                },
                {
                    title: "Infrastructure",
                    description: "Metal structures and fabricated components for infrastructure-related applications.",
                },
                {
                    title: "Energy & Utilities",
                    description: "Custom manufacturing requirements for selected energy and utility applications.",
                },
                {
                    title: "Material Handling",
                    description: "Components and structural products for equipment and material handling systems.",
                },
                {
                    title: "OEM Manufacturing",
                    description: "Made-to-order components aligned with original equipment specifications.",
                },
            ]}
        />
    );
}
