export default function CriticalCSS() {
  return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
          * { box-sizing: border-box; }
          body {
            margin: 0;
            font-family: var(--font-jakarta), ui-sans-serif, system-ui, sans-serif;
            line-height: 1.6;
            color: #0f172a;
            background-color: #ffffff;
          }
          .btn-primary {
            background-color: #ea384c;
            color: white;
            border-radius: 9999px;
            font-weight: 600;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            text-decoration: none;
          }
          .btn-primary:hover { background-color: #d32f3f; }
        `,
      }}
    />
  )
}
