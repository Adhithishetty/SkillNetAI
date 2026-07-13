import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'
import Input from '../components/ui/Input.jsx'
import Card from '../components/ui/Card.jsx'

const colors = [
  { name: 'Primary', hex: '#4F46E5', bg: '#4F46E5' },
  { name: 'Secondary', hex: '#7C3AED', bg: '#7C3AED' },
  { name: 'Gradient', hex: '—', style: { background: 'linear-gradient(135deg,#4F46E5,#7C3AED)' } },
  { name: 'Background', hex: '#F8F9FF', bg: '#F8F9FF', border: true },
  { name: 'Surface', hex: '#FFFFFF', bg: '#FFFFFF', border: true },
  { name: 'Success', hex: '#10B981', bg: '#10B981' },
  { name: 'Warning', hex: '#F59E0B', bg: '#F59E0B' },
  { name: 'Error', hex: '#EF4444', bg: '#EF4444' },
]

const radii = [
  { label: '8px', style: { borderRadius: '8px' } },
  { label: '14px', style: { borderRadius: '14px' } },
  { label: '20px', style: { borderRadius: '20px' } },
  { label: '28px', style: { borderRadius: '28px' } },
  { label: 'Full', style: { borderRadius: '50%' } },
]

export default function DesignSystem() {
  return (
    <div className="max-w-[900px]">
      {/* Page header */}
      <div className="flex justify-between items-start gap-4 mb-7">
        <div>
          <h2 className="font-display text-[26px] font-extrabold mb-1 text-text-primary">🎨 Design System</h2>
          <p className="text-sm text-text-secondary">SkillNetAI component library and style guide.</p>
        </div>
      </div>

      {/* Colors */}
      <section className="mb-10">
        <h3 className="text-base font-bold mb-4 text-text-primary pb-2 border-b border-border">Color Palette</h3>
        <div className="flex gap-2.5 flex-wrap">
          {colors.map((c) => (
            <div key={c.name} className="text-center">
              <div
                className="w-[60px] h-[60px] rounded-sm shadow-sm"
                style={c.style || { background: c.bg, ...(c.border ? { border: '1px solid #E2E8F0' } : {}) }}
              />
              <div className="text-[12px] text-text-muted mt-1">{c.name}<br />{c.hex}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Typography */}
      <section className="mb-10">
        <h3 className="text-base font-bold mb-4 text-text-primary pb-2 border-b border-border">Typography — Syne + DM Sans</h3>
        <div className="space-y-0">
          {[
            { text: 'Display 800 — Build something great', className: 'font-display text-[36px] font-extrabold' },
            { text: 'Heading 700 — Project Collaboration', className: 'font-display text-2xl font-bold' },
            { text: 'Subheading 600 — AI-Powered Matching', className: 'font-display text-[18px] font-semibold' },
            { text: 'Body Light — Connect with students based on skills and tech stack', className: 'text-[15px] text-text-secondary font-light' },
            { text: 'Caption / Label — 13px · Muted', className: 'text-[13px] text-text-muted' },
          ].map((t) => (
            <div key={t.text} className={`py-3 border-b border-border-light ${t.className}`}>{t.text}</div>
          ))}
        </div>
      </section>

      {/* Buttons */}
      <section className="mb-10">
        <h3 className="text-base font-bold mb-4 text-text-primary pb-2 border-b border-border">Buttons</h3>
        <div className="flex items-center flex-wrap gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="primary" size="lg">Large Primary</Button>
          <Button variant="primary" size="sm">Small</Button>
        </div>
      </section>

      {/* Badges & Tags */}
      <section className="mb-10">
        <h3 className="text-base font-bold mb-4 text-text-primary pb-2 border-b border-border">Badges &amp; Tags</h3>
        <div className="flex items-center flex-wrap gap-2.5 mb-3">
          <Badge type="ongoing">Ongoing</Badge>
          <Badge type="completed">Completed</Badge>
          <Badge type="primary">Primary</Badge>
          <Badge type="match">AI Match: 94%</Badge>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {['React', 'Python', 'Machine Learning', 'Docker'].map((tag) => (
            <span key={tag} className="inline-flex items-center px-2.5 py-0.5 bg-gradient-soft text-primary border border-indigo-200 rounded text-[11px] font-medium">
              {tag}
            </span>
          ))}
        </div>
      </section>

      {/* Cards */}
      <section className="mb-10">
        <h3 className="text-base font-bold mb-4 text-text-primary pb-2 border-b border-border">Cards</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-5" hover={false}>
            <div className="font-display text-base font-bold mb-2">Card Title</div>
            <p className="text-[13px] text-text-secondary">Soft shadow, rounded 14px corners, 1px border with subtle hover animation.</p>
          </Card>
          <div className="bg-white rounded border border-border-light shadow-sm p-5">
            <div className="text-[12px] font-semibold text-text-muted tracking-wider uppercase mb-2">Sample Stat</div>
            <div className="font-display text-[28px] font-extrabold text-text-primary leading-none mb-1.5">42</div>
            <div className="text-xs text-success font-medium">↑ Growing</div>
          </div>
          <div className="bg-white rounded shadow border border-border-light p-[22px]">
            <div className="text-[13px] font-bold mb-2.5">Info Card</div>
            <div className="flex justify-between py-2.5 border-b border-border-light text-[13px]">
              <span className="text-text-muted font-medium">Key</span>
              <span className="font-semibold">Value</span>
            </div>
            <div className="flex justify-between py-2.5 text-[13px]">
              <span className="text-text-muted font-medium">Status</span>
              <span className="font-semibold text-success">Active</span>
            </div>
          </div>
        </div>
      </section>

      {/* Form Elements */}
      <section className="mb-10">
        <h3 className="text-base font-bold mb-4 text-text-primary pb-2 border-b border-border">Form Elements</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Text Input" type="text" placeholder="Placeholder text" />
          <Input as="select" label="Select Dropdown">
            <option>Option 1</option>
            <option>Option 2</option>
          </Input>
          <div className="md:col-span-2">
            <Input as="textarea" label="Textarea" rows={3} placeholder="Multi-line input..." />
          </div>
        </div>
      </section>

      {/* Border radius */}
      <section className="mb-10">
        <h3 className="text-base font-bold mb-4 text-text-primary pb-2 border-b border-border">Border Radius System</h3>
        <div className="flex items-center gap-3 flex-wrap">
          {radii.map((r) => (
            <div key={r.label} className="text-center">
              <div
                className="w-[60px] h-[60px] bg-gradient-soft border border-indigo-200 flex items-center justify-center text-[10px] font-semibold text-primary"
                style={r.style}
              >
                {r.label}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
