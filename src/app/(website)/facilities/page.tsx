
import ContentPage from "@/components/website/content-page";

export default function FacilitiesPage() {
    return (
        <ContentPage
            eyebrow="Facilities & infrastructure"
            title="A connected view of manufacturing operations."
            description="Explore the different operational areas that can be represented in the manufacturing platform."
            image="https://images.unsplash.com/photo-1565043666747-69f6646db940"
            imageAlt="Industrial factory interior"
            breadcrumb="Facilities"
            sectionTitle="Operational areas"
            sectionDescription="These are illustrative facility areas. Add actual factory photographs, machine lists, capacity and locations only after confirming company details."
            cards={[
                {
                    title: "Raw Material Store",
                    description: "Material inward, supplier receipts, stock balances and storage locations.",
                },
                {
                    title: "Production Floor",
                    description: "Production orders, material issue records and manufacturing progress.",
                },
                {
                    title: "Quality Inspection Area",
                    description: "Inspection records, acceptance decisions and rejection tracking.",
                },
                {
                    title: "Finished Goods Store",
                    description: "Finished stock, customer order reservations and dispatch preparation.",
                },
                {
                    title: "Packing & Dispatch",
                    description: "Packing details, dispatch records, transporter information and delivery status.",
                },
                {
                    title: "Planning & Administration",
                    description: "Order coordination, purchase planning, production scheduling and reporting.",
                },
            ]}
        />
    );
}
