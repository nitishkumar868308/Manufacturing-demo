
import ContentPage from "@/components/website/content-page";

export default function QualityPage() {
    return (
        <ContentPage
            eyebrow="Quality management"
            title="Quality checkpoints throughout the manufacturing workflow."
            description="A structured approach to inspection records, material traceability, production checks and finished goods verification."
            image="https://images.unsplash.com/photo-1581092921461-eab62e97a780"
            imageAlt="Industrial quality inspection"
            breadcrumb="Quality"
            sectionTitle="Quality visibility at every stage"
            sectionDescription="The platform supports demo quality records and configurable inspection workflows. Actual certifications, standards and audit credentials must be added only after verification."
            cards={[
                {
                    title: "Incoming Material Inspection",
                    description: "Record received quantities, accepted materials, rejected materials and supplier references.",
                    points: ["Goods receipt records", "Material acceptance", "Supplier traceability"],
                },
                {
                    title: "In-Process Inspection",
                    description: "Maintain inspection records at defined production checkpoints.",
                    points: ["Production reference", "Inspection quantities", "Inspection remarks"],
                },
                {
                    title: "Finished Goods Inspection",
                    description: "Record passed and rejected quantities before finished goods are made available for dispatch.",
                    points: ["Accepted output", "Rejected output", "Inspection history"],
                },
            ]}
        />
    );
}
