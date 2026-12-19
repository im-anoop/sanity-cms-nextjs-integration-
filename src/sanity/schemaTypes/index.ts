import type {SchemaTypeDefinition} from 'sanity'
import {quote} from './quote'
import {book} from './book'

export const schemaTypes: SchemaTypeDefinition[] = [quote, book]
export const schema = {types: schemaTypes}