// Practical service content. No unverified prices, inventory or guarantees.
export const serviceContent: Record<string, { heading: string; paragraphs: string[]; questions: [string, string][] }> = {
  'buying-selling': {
    heading: 'Buying, selling and resale support in Vasai–Virar',
    paragraphs: ['For a purchase enquiry, share your preferred locality, budget, configuration and timeline. Vasai Realtors can help you discuss residential flats, resale homes or commercial premises across Vasai, Nalasopara and Virar, then coordinate suitable site visits.', 'For a sale enquiry, share the property location, configuration, carpet area, expected price and availability. Discuss the service scope and brokerage before proceeding. Ask for current documents and confirm the property details with appropriate professionals.'],
    questions: [['Can I enquire about resale flats in Vasai West?', 'Yes. Share your preferred location, budget and configuration. Current resale availability and property details must be confirmed with the team.'], ['What should I share when selling my property?', 'Start with the location, configuration, carpet area, expected price and availability. Share sensitive ownership documents only through a separately agreed secure process.']],
  },
  'rental-services': {
    heading: 'Rental assistance for tenants and property owners',
    paragraphs: ['Looking for a flat, shop or office on rent in Vasai, Nalasopara or Virar? Share your monthly budget, preferred locality, configuration, furnishing needs and move-in timeline so the team can discuss suitable options.', 'Owners can enquire about giving a property on rent and tenant finding assistance. Confirm the expected rent, deposit, maintenance charges, agreement terms and brokerage before making a commitment. Availability and individual terms vary by property.'],
    questions: [['Do you assist both tenants and landlords?', 'Yes. Choose Rent if you need a property, or Give Property on Rent if you are an owner. The team can then discuss the relevant next steps.'], ['Can I enquire about commercial rentals?', 'Yes. Share whether you need a shop, office or another commercial space, along with the location, budget and intended use. Ask the team to confirm current availability and suitability.']],
  },
  'new-projects': {
    heading: 'Compare project options before arranging a site visit',
    paragraphs: ['Discuss new launches, under-construction and ready-to-move projects across Vasai, Nalasopara and Virar. Share your preferred location, configuration, budget and possession timeline to focus your enquiry.', 'Request current pricing, carpet area, payment terms, possession information, brochures and applicable MahaRERA details for the specific project. Website imagery alone does not establish project availability or approvals.'],
    questions: [['Where can I see current projects?', 'Visit the New Projects page for published project records. If no suitable record is shown, contact the team to discuss current options.'], ['What should I confirm before choosing a project?', 'Ask for project-specific pricing, specifications, availability, possession information and applicable registration documents. Obtain independent professional advice before committing.']],
  },
  'home-loan': {
    heading: 'Plan your loan enquiry with clearer requirements',
    paragraphs: ['Use the property calculators to explore indicative EMIs and down payment scenarios for your intended purchase. Then share the property budget and the assistance you need so the team can coordinate your loan enquiry.', 'Vasai Realtors provides assistance and coordination, rather than lending. The financial institution determines eligibility, interest rates, documentation requirements and approval. Calculator results are estimates, not a loan offer.'],
    questions: [['Does an EMI estimate confirm loan eligibility?', 'No. It is an indicative calculation based on your inputs. The lender assesses eligibility and the final terms.'], ['Can you help coordinate loan documentation?', 'You can enquire about documentation assistance and coordination. Confirm the exact requirements with the lender and avoid uploading financial records through the general enquiry form.']],
  },
  interiors: {
    heading: 'Discuss interiors, renovation and home improvement',
    paragraphs: ['Planning a modular kitchen, wardrobes, painting or a broader renovation in Vasai–Virar? Share the location, approximate space, scope, budget and timeline so the team can coordinate relevant assistance.', 'Electrical, plumbing, carpentry and maintenance enquiries can also be discussed. Agree the scope, materials, quotation, schedule and responsibility for the work with the service provider before starting.'],
    questions: [['Can I enquire about a small renovation?', 'Yes. Describe the work and location, along with your budget and timeline. The team can confirm suitable assistance and availability.'], ['Are interior prices fixed on the website?', 'No fixed interior or renovation price is advertised. A quotation depends on the specific scope, materials, site conditions and provider agreement.']],
  },
  documentation: {
    heading: 'Coordinate property paperwork and registration enquiries',
    paragraphs: ['Vasai Realtors can assist with coordination for property documentation, agreements, registration enquiries and verification. Explain whether the enquiry relates to buying, selling or renting so the team can understand the context.', 'Confirm the required documents, applicable charges and appointment arrangements with the relevant authority or professional. Documentation coordination does not replace independent legal advice or a title review by a qualified legal professional.'],
    questions: [['Can I enquire about rental agreement assistance?', 'Yes. Share the property location and your agreement-related requirements. Confirm the service scope, documents and charges before proceeding.'], ['Does coordination replace a legal review?', 'No. Obtain advice from a qualified legal professional for title, ownership, contractual rights and legal obligations.']],
  },
};
