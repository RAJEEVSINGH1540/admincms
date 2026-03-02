export const validateUrl = (url) => {
    if (!url || !url.trim()) return null
    try {
        new URL(url)
        return null
    } catch {
        return 'Please enter a valid URL'
    }
}

export const validateRequired = (value, fieldName) => {
    if (!value || !value.trim()) {
        return `${fieldName} is required`
    }
    return null
}

export const validateMinLength = (value, min, fieldName) => {
    if (value && value.trim().length < min) {
        return `${fieldName} must be at least ${min} characters`
    }
    return null
}

export const validateMaxLength = (value, max, fieldName) => {
    if (value && value.trim().length > max) {
        return `${fieldName} must be less than ${max} characters`
    }
    return null
}

export const validateBullet = (value) => {
    if (!value || !value.trim()) {
        return 'Bullet point cannot be empty'
    }
    if (value.trim().length < 3) {
        return 'Bullet point must be at least 3 characters'
    }
    if (value.trim().length > 500) {
        return 'Bullet point must be less than 500 characters'
    }
    return null
}

export const validateBannerForm = (data) => {
    const errors = {}

    const imageErr = validateUrl(data.image)
    if (data.image && imageErr) errors.image = imageErr

    const headingMax = validateMaxLength(data.heading, 200, 'Heading')
    if (headingMax) errors.heading = headingMax

    const paragraphMax = validateMaxLength(data.paragraph, 2000, 'Paragraph')
    if (paragraphMax) errors.paragraph = paragraphMax

    return Object.keys(errors).length > 0 ? errors : null
}

export const validateContentImageForm = (data) => {
    const errors = {}

    const imageErr = validateUrl(data.image)
    if (data.image && imageErr) errors.image = imageErr

    const paragraphMax = validateMaxLength(data.paragraph, 1000, 'Paragraph')
    if (paragraphMax) errors.paragraph = paragraphMax

    return Object.keys(errors).length > 0 ? errors : null
}

export const validateFeatureImageForm = (data) => {
    const errors = {}

    const imageErr = validateUrl(data.image)
    if (data.image && imageErr) errors.image = imageErr

    return Object.keys(errors).length > 0 ? errors : null
}

export const validateBulletSectionForm = (data) => {
    const errors = {}

    const imageErr = validateUrl(data.image)
    if (data.image && imageErr) errors.image = imageErr

    const headingMax = validateMaxLength(data.heading, 200, 'Heading')
    if (headingMax) errors.heading = headingMax

    if (data.bullets) {
        const bulletErrors = data.bullets
            .map((b, i) => {
                const err = validateBullet(b)
                return err ? { index: i, message: err } : null
            })
            .filter(Boolean)

        if (bulletErrors.length > 0) errors.bullets = bulletErrors
    }

    return Object.keys(errors).length > 0 ? errors : null
}

export const getValidator = (sectionKey) => {
    const validators = {
        banner: validateBannerForm,
        contentImage: validateContentImageForm,
        featureImage: validateFeatureImageForm,
        section1: validateBulletSectionForm,
        section2: validateBulletSectionForm,
    }
    return validators[sectionKey] || (() => null)
}