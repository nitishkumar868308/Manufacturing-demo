
import ContentPage from "@/components/website/content-page";

export default function ProjectsPage() {
    return (
        <ContentPage
            eyebrow="Projects & applications"
            title="Manufacturing applications shaped around project requirements."
            description="Explore illustrative project categories and the types of manufacturing requirements that can be supported."
            image="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122"
            imageAlt="Industrial project manufacturing"
            breadcrumb="Projects"
            sectionTitle="Example project categories"
            sectionDescription="These are sample project concepts for the website layout, not verified customer projects or completed work."
            cards={[
                {
                    title: "Custom Steel Structures",
                    description: "Illustrative project for fabricated structural components based on customer drawings.",
                },
                {
                    title: "Equipment Components",
                    description: "Illustrative project for made-to-order industrial machine components.",
                },
                {
                    title: "Metal Fabrication",
                    description: "Illustrative project for customized fabrication and component assembly.",
                },
            ]}
        />
    );
}
