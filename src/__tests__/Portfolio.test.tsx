import { render, screen, fireEvent, act } from '@testing-library/react'
import App from '../App'

// Mock clipboard API
Object.assign(navigator, {
  clipboard: {
    writeText: jest.fn().mockResolvedValue(undefined),
  },
})

describe('Portfolio – Janessa Ng', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Hero section', () => {
    it('renders the name Janessa Ng as the main heading', () => {
      render(<App />)
      expect(screen.getByRole('heading', { name: /janessa ng/i, level: 1 })).toBeInTheDocument()
    })

    it('renders the role subtitle Business Analyst (Payments)', () => {
      render(<App />)
      // appears in hero and experience; at least one should be visible
      const matches = screen.getAllByText(/Business Analyst \(Payments\)/i)
      expect(matches.length).toBeGreaterThanOrEqual(1)
    })

    it('renders the hero display portrait with alt text', () => {
      render(<App />)
      // The hero portrait alt is exactly "Janessa Ng portrait" (not "secondary")
      const heroImg = screen.getByAltText('Janessa Ng portrait')
      expect(heroImg).toBeInTheDocument()
      expect(heroImg).toHaveAttribute('src', '/images/display.png')
    })
  })

  describe('Navigation', () => {
    it('renders nav links for Experience, Education, Skills, Contact', () => {
      render(<App />)
      // Accessible links (desktop nav – mobile nav is aria-hidden)
      expect(screen.getByRole('link', { name: 'Experience' })).toBeInTheDocument()
      expect(screen.getByRole('link', { name: 'Education' })).toBeInTheDocument()
      expect(screen.getByRole('link', { name: 'Skills' })).toBeInTheDocument()
      expect(screen.getByRole('link', { name: 'Contact' })).toBeInTheDocument()
    })

    it('nav LinkedIn button links to correct profile URL', () => {
      render(<App />)
      const linkedinLinks = screen.getAllByRole('link', { name: /linkedin/i })
      expect(linkedinLinks[0]).toHaveAttribute('href', 'https://www.linkedin.com/in/janessa-ng')
    })
  })

  describe('CTA Links', () => {
    it('LinkedIn CTA has correct href, target and rel', () => {
      render(<App />)
      const links = screen.getAllByRole('link', { name: /linkedin/i })
      const externalLinkedIn = links.find(
        (l) => l.getAttribute('href') === 'https://www.linkedin.com/in/janessa-ng'
      )
      expect(externalLinkedIn).toBeDefined()
      expect(externalLinkedIn).toHaveAttribute('target', '_blank')
      expect(externalLinkedIn).toHaveAttribute('rel', 'noopener noreferrer')
    })

    it('Hire Me mailto link has correct href', () => {
      render(<App />)
      const hireLinks = screen.getAllByRole('link', { name: /hire me|contact me/i })
      expect(hireLinks[0]).toHaveAttribute(
        'href',
        expect.stringContaining('mailto:janessa.njy@gmail.com')
      )
    })

    it('displays the email address janessa.njy@gmail.com visibly', () => {
      render(<App />)
      // Email appears in Hero and Contact – at least one instance
      const matches = screen.getAllByText(/janessa\.njy@gmail\.com/i)
      expect(matches.length).toBeGreaterThanOrEqual(1)
    })
  })

  describe('Copy email button', () => {
    it('copies email to clipboard when copy button is clicked', async () => {
      render(<App />)
      // Both Hero and Contact have a Copy Email button; grab the first
      const copyBtns = screen.getAllByRole('button', { name: /copy email/i })
      await act(async () => {
        fireEvent.click(copyBtns[0])
      })
      expect(navigator.clipboard.writeText).toHaveBeenCalledWith('janessa.njy@gmail.com')
    })

    it('shows Copied! feedback after clicking copy button', async () => {
      render(<App />)
      const copyBtns = screen.getAllByRole('button', { name: /copy email/i })
      await act(async () => {
        fireEvent.click(copyBtns[0])
      })
      expect(screen.getAllByText(/copied!/i).length).toBeGreaterThanOrEqual(1)
    })
  })

  describe('Experience section', () => {
    it('shows DBS Bank Ltd as employer', () => {
      render(<App />)
      expect(screen.getByText(/DBS Bank Ltd/i)).toBeInTheDocument()
    })

    it('shows the Business Analyst (Payments) role title in experience', () => {
      render(<App />)
      const roles = screen.getAllByText(/Business Analyst \(Payments\)/i)
      expect(roles.length).toBeGreaterThanOrEqual(1)
    })

    it('shows employment dates Jul 2022 – April 2026', () => {
      render(<App />)
      expect(screen.getByText(/Jul 2022/i)).toBeInTheDocument()
      expect(screen.getByText(/April 2026/i)).toBeInTheDocument()
    })

    it('shows all 7 experience bullet points', () => {
      render(<App />)
      expect(screen.getByText(/cross functional stakeholders/i)).toBeInTheDocument()
      expect(screen.getByText(/Vietnam NAPAS|NAPAS Consolidated Debit/i)).toBeInTheDocument()
      expect(screen.getByText(/end-to-end flow diagrams/i)).toBeInTheDocument()
      expect(screen.getByText(/server and application logs.*Linux|Linux.*logs/i)).toBeInTheDocument()
      expect(screen.getByText(/JIRA.*Confluence|Confluence.*JIRA/i)).toBeInTheDocument()
      expect(screen.getByText(/SQL.*queries|payment transactions/i)).toBeInTheDocument()
      expect(screen.getByText(/UAT.*APIs|APIs.*testing/i)).toBeInTheDocument()
    })

    it('renders secondary portrait image in or near the experience section', () => {
      render(<App />)
      const secondaryImg = screen.getByAltText('Janessa Ng secondary portrait')
      expect(secondaryImg).toBeInTheDocument()
    })
  })

  describe('Education section', () => {
    it('shows National University of Singapore', () => {
      render(<App />)
      expect(screen.getByText(/National University of Singapore/i)).toBeInTheDocument()
    })

    it('shows degree details', () => {
      render(<App />)
      // "Bachelor of Engineering (Honours), Mechanical Engineering, 2nd Upper Class" is in one element
      expect(screen.getByText(/Bachelor of Engineering/i)).toBeInTheDocument()
      // "2nd Upper Class" appears as a tag and in the degree paragraph — use getAllByText
      const matches2nd = screen.getAllByText(/2nd Upper Class|Honours/i)
      expect(matches2nd.length).toBeGreaterThanOrEqual(1)
    })

    it('shows Mechanical Engineering in education', () => {
      render(<App />)
      const matches = screen.getAllByText(/Mechanical Engineering/i)
      expect(matches.length).toBeGreaterThanOrEqual(1)
    })

    it('shows education dates Aug 2018 – Jun 2022', () => {
      render(<App />)
      expect(screen.getByText(/Aug 2018/i)).toBeInTheDocument()
      expect(screen.getByText(/Jun 2022/i)).toBeInTheDocument()
    })
  })

  describe('Skills section', () => {
    it('renders all 6 skill badges', () => {
      render(<App />)
      expect(screen.getByText('Microsoft Office Suite')).toBeInTheDocument()
      expect(screen.getByText('Excel')).toBeInTheDocument()
      expect(screen.getByText('Python')).toBeInTheDocument()
      expect(screen.getByText('SQL')).toBeInTheDocument()
      expect(screen.getByText('PowerBI')).toBeInTheDocument()
      expect(screen.getByText('Linux')).toBeInTheDocument()
    })
  })

  describe('Contact section', () => {
    it('renders a mailto link in the contact section', () => {
      render(<App />)
      const mailtoLinks = screen.getAllByRole('link', { name: /contact|email|get in touch|hire/i })
      const hasMailto = mailtoLinks.some((l) =>
        l.getAttribute('href')?.includes('mailto:janessa.njy@gmail.com')
      )
      expect(hasMailto).toBe(true)
    })

    it('renders LinkedIn link in contact section', () => {
      render(<App />)
      const links = screen.getAllByRole('link', { name: /linkedin/i })
      const hasLinkedIn = links.some(
        (l) => l.getAttribute('href') === 'https://www.linkedin.com/in/janessa-ng'
      )
      expect(hasLinkedIn).toBe(true)
    })
  })
})
