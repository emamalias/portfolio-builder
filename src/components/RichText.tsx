import React from 'react'
import { SerializedEditorState } from 'lexical'

// Simple rich text renderer - for production, use @payloadcms/richtext-lexical/render
// This is a basic implementation for display purposes
export function RichText({ content }: { content: SerializedEditorState | string | null | undefined }) {
  if (!content) return null

  // If it's a string, render as-is
  if (typeof content === 'string') {
    return <div dangerouslySetInnerHTML={{ __html: content }} />
  }

  // For Lexical content, we'll render a simplified version
  // In production, you'd use the proper Lexical renderer
  if (content.root) {
    const renderNode = (node: any): React.ReactNode => {
      if (!node) return null

      switch (node.type) {
        case 'paragraph':
          return (
            <p key={node.key} className="mb-4">
              {node.children?.map((child: any) => renderNode(child))}
            </p>
          )
        case 'text':
          return <span key={node.key}>{node.text}</span>
        case 'heading':
          const HeadingTag = `h${node.tag}` as keyof JSX.IntrinsicElements
          return (
            <HeadingTag key={node.key} className="mb-2 font-bold">
              {node.children?.map((child: any) => renderNode(child))}
            </HeadingTag>
          )
        case 'list':
          const ListTag = node.listType === 'bullet' ? 'ul' : 'ol'
          return (
            <ListTag key={node.key} className="mb-4 ml-6 list-disc">
              {node.children?.map((child: any) => renderNode(child))}
            </ListTag>
          )
        case 'listitem':
          return (
            <li key={node.key}>{node.children?.map((child: any) => renderNode(child))}</li>
          )
        case 'link':
          return (
            <a
              key={node.key}
              href={node.attributes?.url}
              className="text-blue-600 underline"
              target={node.attributes?.target || '_self'}
            >
              {node.children?.map((child: any) => renderNode(child))}
            </a>
          )
        default:
          return node.children?.map((child: any) => renderNode(child))
      }
    }

    return <div className="rich-text">{renderNode(content.root)}</div>
  }

  return null
}

