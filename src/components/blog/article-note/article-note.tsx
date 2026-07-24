import React from 'react'
import Markdown from 'react-markdown'
import './article-styles.css'
import remarkGfm from 'remark-gfm'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

export const Article = ({ children, ...props }: React.ComponentProps<"div">) => {
  return (
    <div className='article-note' {...props}>
      <Markdown 
        remarkPlugins={[[remarkGfm, { singleTilde: false }]]}
        components={{
          code(props) {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const {children, className, node, ref, ...rest} = props
            const match = /language-(\w+)/.exec(className || '')
            return match ? (
              <SyntaxHighlighter
                {...rest}
                PreTag="div"
                language={match[1]}
                style={atomDark}
              >
                {String(children).replace(/\n$/, '')}
              </SyntaxHighlighter>
            ) : (
              <code {...rest} className={className}>
                {children}
              </code>
            )
          }
        }}
      >{String(children)}</Markdown>
    </div>
  )
}