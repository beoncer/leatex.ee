export default function CriticalCSS() {
  return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
          /* Critical CSS for LCP optimization */
          * {
            box-sizing: border-box;
          }
          
          body {
            margin: 0;
            font-family: var(--font-inter), Inter, system-ui, sans-serif;
            line-height: 1.6;
            color: #1f2937;
            background-color: #ffffff;
          }
          
          /* Hero section critical styles */
          .hero-section {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
            position: relative;
            overflow: hidden;
          }
          
          .hero-content {
            max-width: 1200px;
            margin: 0 auto;
            padding: 2rem;
            text-align: center;
            z-index: 2;
            position: relative;
          }
          
          .hero-title {
            font-size: 3rem;
            font-weight: 700;
            color: #1f2937;
            margin-bottom: 1.5rem;
            line-height: 1.2;
          }
          
          .hero-description {
            font-size: 1.25rem;
            color: #6b7280;
            margin-bottom: 2rem;
            max-width: 600px;
            margin-left: auto;
            margin-right: auto;
          }
          
          .hero-buttons {
            display: flex;
            gap: 1rem;
            justify-content: center;
            flex-wrap: wrap;
          }
          
          .btn-primary {
            background-color: #dc2626;
            color: white;
            padding: 0.75rem 2rem;
            border-radius: 0.5rem;
            text-decoration: none;
            font-weight: 600;
            transition: background-color 0.2s;
            display: inline-block;
          }
          
          .btn-primary:hover {
            background-color: #b91c1c;
          }
          
          .btn-secondary {
            background-color: transparent;
            color: #dc2626;
            padding: 0.75rem 2rem;
            border: 2px solid #dc2626;
            border-radius: 0.5rem;
            text-decoration: none;
            font-weight: 600;
            transition: all 0.2s;
            display: inline-block;
          }
          
          .btn-secondary:hover {
            background-color: #dc2626;
            color: white;
          }
          
          /* Navigation critical styles */
          .nav-container {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            z-index: 50;
            background-color: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            border-bottom: 1px solid #e5e7eb;
          }
          
          .nav-content {
            max-width: 1200px;
            margin: 0 auto;
            padding: 1rem 2rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
          }
          
          .logo {
            font-size: 1.5rem;
            font-weight: 700;
            color: #dc2626;
            text-decoration: none;
          }
          
          .nav-links {
            display: flex;
            gap: 2rem;
            list-style: none;
            margin: 0;
            padding: 0;
          }
          
          .nav-link {
            color: #374151;
            text-decoration: none;
            font-weight: 500;
            transition: color 0.2s;
          }
          
          .nav-link:hover {
            color: #dc2626;
          }
          
          /* Image optimization */
          .hero-image {
            max-width: 100%;
            height: auto;
            border-radius: 0.5rem;
            box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
          }
          
          /* Loading states */
          .loading {
            opacity: 0;
            transition: opacity 0.3s ease-in-out;
          }
          
          .loaded {
            opacity: 1;
          }
          
          /* Responsive design */
          @media (max-width: 768px) {
            .hero-title {
              font-size: 2rem;
            }
            
            .hero-description {
              font-size: 1rem;
            }
            
            .hero-buttons {
              flex-direction: column;
              align-items: center;
            }
            
            .nav-links {
              display: none;
            }
          }
        `,
      }}
    />
  )
}
