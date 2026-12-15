
import ContentPage from "@/components/website/content-page";

export default function CapabilitiesPage() {
    return (
        <ContentPage
            eyebrow="Manufacturing capabilities"
            title="Connected capabilities for industrial manufacturing."
            description="Explore the sample capabilities covering product requirements, materials, manufacturing operations and order fulfilment."
            image="https://images.unsplash.com/photo-1567789884554-0b844b597180"
            imageAlt="Manufacturing equipment"
            breadcrumb="Capabilities"
            sectionTitle="From requirements to finished products"
            sectionDescription="The following capabilities represent the platform's configurable manufacturing workflow. Actual processes depend on the company's facilities and equipment."
            cards={[
                {
                    title: "Product Engineering Coordination",
                    description: "Coordinate drawings, technical specifications, product revisions and customer requirements.",
                    points: ["Drawing review", "Specification records", "Product configuration"],
                },
                {
                    title: "Material Procurement",
                    description: "Organize supplier information, purchase orders, material receipts and inward records.",
                    points: ["Supplier records", "Purchase orders", "Goods receipt"],
                },
                {
                    title: "Production Planning",
                    description: "Plan production orders and material requirements using product bills of materials.",
                    points: ["BOM planning", "Material issue", "Production stages"],
                },
                {
                    title: "Inventory Control",
                    description: "Maintain separate records for raw material, work-in-progress and finished goods.",
                    points: ["Stock balances", "Stock movements", "Low stock monitoring"],
                },
                {
                    title: "Quality Inspection",
                    description: "Record inspection quantities, accepted output, rejected units and inspection remarks.",
                    points: ["Inspection records", "Accepted quantity", "Rejection tracking"],
                },
                {
                    title: "Dispatch & Delivery",
                    description: "Coordinate packing, dispatch information and customer delivery status.",
                    points: ["Dispatch records", "Transport details", "Delivery history"],
                },
            ]}
        />
    );
}
