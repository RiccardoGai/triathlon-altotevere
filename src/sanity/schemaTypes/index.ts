import { newsType, pageType, settingsType } from './documents'
import { sectionTypes } from './sections'

export const schemaTypes = [settingsType, pageType, newsType, ...sectionTypes]
