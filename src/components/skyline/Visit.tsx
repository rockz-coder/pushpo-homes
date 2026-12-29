'use client'

import React, { useMemo } from 'react'

import { LeadForm, type LeadFormProps } from '../pageBlocks/LeadForm'
import { useChoice } from './store'

/** The site visit form. It already knows the building or flat the visitor asked about. */
export const Visit: React.FC<LeadFormProps> = (props) => {
  const { asked } = useChoice()
  const list = useMemo(
    () =>
      asked && !props.properties.includes(asked) ? [asked, ...props.properties] : props.properties,
    [asked, props.properties],
  )
  return <LeadForm {...props} properties={list} wanted={asked} />
}
