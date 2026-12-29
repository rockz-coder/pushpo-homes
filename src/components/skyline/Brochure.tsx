'use client'

import React, { useMemo } from 'react'

import { LeadForm, type SimpleFormField } from '../pageBlocks/LeadForm'

/** The brochure of a project: name and number first, then the PDF opens. */
export const Brochure: React.FC<{
  formId: number | string | null
  fields: SimpleFormField[]
  project: string
  file: { url: string; size: string }
}> = ({ formId, fields, project, file }) => {
  const fixed = useMemo(() => ({ property: project }), [project])
  return (
    <LeadForm
      done={
        <a className="sk-btn" href={file.url} rel="noopener" target="_blank">
          Open the brochure
        </a>
      }
      fields={fields}
      fixed={fixed}
      formId={formId}
      properties={[]}
      submitLabel="Get the brochure"
      successText={`The brochure is a PDF${file.size ? ` of ${file.size}` : ''}.`}
      successTitle="Here it is, {name}."
    />
  )
}
