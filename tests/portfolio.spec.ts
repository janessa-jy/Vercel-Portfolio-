import { test, expect } from '@playwright/test'
import * as path from 'path'
import * as fs from 'fs'

test.describe('Portfolio – HTTP & errors', () => {
  test('page loads with HTTP 200 and zero console errors', async ({ page }) => {
    const errors: string[] = []
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text())
    })
    page.on('pageerror', (err) => errors.push(err.message))

    const response = await page.goto('/')
    expect(response?.status()).toBe(200)
    await page.waitForLoadState('networkidle')
    expect(errors).toHaveLength(0)
  })
})

test.describe('Portfolio – Image integrity', () => {
  test('hero display image loads completely with non-empty alt text', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')

    // exact alt to avoid matching the secondary portrait
    const heroImg = page.getByAltText('Janessa Ng portrait')
    await expect(heroImg).toBeVisible()
    const alt = await heroImg.getAttribute('alt')
    expect(alt).toBeTruthy()
    expect(alt!.length).toBeGreaterThan(0)

    const loaded = await heroImg.evaluate((img: HTMLImageElement) => img.naturalWidth > 0)
    expect(loaded).toBe(true)
  })

  test('secondary portrait image loads completely with non-empty alt text', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')

    const secondaryImg = page.getByAltText(/secondary portrait|professional photo|janessa ng.*secondary/i)
    await expect(secondaryImg).toBeVisible()
    const alt = await secondaryImg.getAttribute('alt')
    expect(alt).toBeTruthy()

    const loaded = await secondaryImg.evaluate((img: HTMLImageElement) => img.naturalWidth > 0)
    expect(loaded).toBe(true)
  })

  test('no 404 network responses for image resources', async ({ page }) => {
    const failed404s: string[] = []
    page.on('response', (response) => {
      if (
        response.status() === 404 &&
        /\.(png|jpg|jpeg|gif|svg|webp)$/i.test(response.url())
      ) {
        failed404s.push(response.url())
      }
    })

    await page.goto('/')
    await page.waitForLoadState('networkidle')
    expect(failed404s).toHaveLength(0)
  })
})

test.describe('Portfolio – Content completeness', () => {
  test('shows Janessa Ng as the main heading', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { name: /janessa ng/i, level: 1 })).toBeVisible()
  })

  test('shows Business Analyst (Payments) subtitle', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByText(/Business Analyst \(Payments\)/i).first()).toBeVisible()
  })

  test('shows NUS education details', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByText(/National University of Singapore/i)).toBeVisible()
    await expect(page.getByText(/Bachelor of Engineering/i)).toBeVisible()
    await expect(page.getByText(/Mechanical Engineering/i).first()).toBeVisible()
    await expect(page.getByText(/2nd Upper|Second Upper|Honours/i).first()).toBeVisible()
  })

  test('shows DBS Bank Ltd experience with dates', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByText(/DBS Bank Ltd/i)).toBeVisible()
    await expect(page.getByText(/Jul 2022/i)).toBeVisible()
    await expect(page.getByText(/April 2026/i)).toBeVisible()
  })

  test('shows all 7 experience bullet points', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByText(/cross functional stakeholders/i)).toBeVisible()
    await expect(page.getByText(/NAPAS|Vietnam/i).first()).toBeVisible()
    await expect(page.getByText(/end-to-end flow diagrams/i)).toBeVisible()
    await expect(page.getByText(/Linux/i).first()).toBeVisible()
    await expect(page.getByText(/JIRA/i)).toBeVisible()
    await expect(page.getByText(/SQL/i).first()).toBeVisible()
    await expect(page.getByText(/UAT/i)).toBeVisible()
  })

  test('shows all 6 skill items', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByText('Microsoft Office Suite')).toBeVisible()
    await expect(page.getByText('Excel')).toBeVisible()
    await expect(page.getByText('Python')).toBeVisible()
    await expect(page.getByText('SQL').first()).toBeVisible()
    await expect(page.getByText('PowerBI')).toBeVisible()
    await expect(page.getByText('Linux').first()).toBeVisible()
  })
})

test.describe('Portfolio – CTA verification', () => {
  test('LinkedIn button has correct href, target, and rel', async ({ page }) => {
    await page.goto('/')
    const links = page.locator('a[href="https://www.linkedin.com/in/janessa-ng"]')
    const count = await links.count()
    expect(count).toBeGreaterThan(0)

    const first = links.first()
    await expect(first).toHaveAttribute('target', '_blank')
    await expect(first).toHaveAttribute('rel', 'noopener noreferrer')
  })

  test('Hire Me / contact button triggers mailto to janessa.njy@gmail.com', async ({ page }) => {
    await page.goto('/')
    const mailtoLink = page.locator('a[href*="mailto:janessa.njy@gmail.com"]').first()
    await expect(mailtoLink).toBeVisible()
    const href = await mailtoLink.getAttribute('href')
    expect(href).toContain('mailto:janessa.njy@gmail.com')
  })
})

test.describe('Portfolio – Responsive layout', () => {
  test('Desktop 1440x900: no horizontal overflow', async ({ page, viewport }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    await page.waitForLoadState('networkidle')

    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth <= window.innerWidth
    })
    expect(overflow).toBe(true)
  })

  test('Mobile 390x844: no horizontal overflow', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    await page.waitForLoadState('networkidle')

    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth <= window.innerWidth
    })
    expect(overflow).toBe(true)
  })
})

test.describe('Portfolio – Screenshots', () => {
  test('Desktop full-page screenshot', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    await page.waitForLoadState('networkidle')

    const dir = path.join(process.cwd(), 'screenshots')
    fs.mkdirSync(dir, { recursive: true })
    await page.screenshot({ path: path.join(dir, 'desktop.png'), fullPage: true })
  })

  test('Mobile full-page screenshot', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    await page.waitForLoadState('networkidle')

    const dir = path.join(process.cwd(), 'screenshots')
    fs.mkdirSync(dir, { recursive: true })
    await page.screenshot({ path: path.join(dir, 'mobile.png'), fullPage: true })
  })
})
