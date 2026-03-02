export const SECTION_TITLES = {
  banner: 'Banner Section',
  contentImage: 'Image & Content',
  featureImage: 'Feature Image',
  section1: 'Section 1',
  section2: 'Section 2',
}

export const getSectionTitle = (key) => {
  return SECTION_TITLES[key] || `Section - ${key}`
}