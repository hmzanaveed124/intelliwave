import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { ArrowRight } from 'lucide-react';

interface ContactFormProps {
  trigger?: React.ReactNode;
  formspreeId?: string;
  enquiryType?: string;
}

export const ContactForm = ({
  trigger,
  formspreeId = 'YOUR_FORMSPREE_ID',
  enquiryType = 'Technology review',
}: ContactFormProps) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const isQuantSafe = enquiryType === 'Quant Safe readiness assessment';
  const initialPriority = isQuantSafe ? 'quantum-readiness' : '';
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    role: '',
    priority: initialPriority,
    message: '',
  });

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          enquiryType,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit form');
      }

      toast({
        title: 'Review requested',
        description: 'Thank you. We will respond with a focused next step shortly.',
      });
      setFormData({
        name: '',
        email: '',
        company: '',
        role: '',
        priority: initialPriority,
        message: '',
      });
      setOpen(false);
    } catch {
      toast({
        title: 'Unable to send your request',
        description: 'Please try again or email contact@intelliwave.co.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button size="lg" className="rounded-xl bg-primary text-white hover:bg-primary-hover">
            Request a technology review
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-h-[92vh] overflow-y-auto rounded-[24px] border-black/10 bg-[#f8f7f4] p-6 sm:max-w-[680px] sm:p-8">
        <DialogHeader>
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-primary">
            {enquiryType}
          </p>
          <DialogTitle className="font-editorial pt-2 text-4xl font-normal tracking-[-0.035em] text-[#242422] sm:text-5xl">
            {isQuantSafe ? 'Discuss your quantum readiness.' : 'Tell us where the firm is feeling friction.'}
          </DialogTitle>
          <DialogDescription className="pt-2 text-base leading-7 text-black/52">
            {isQuantSafe
              ? 'Tell us about the systems and suppliers you want to assess. We will discuss the scope, available evidence and practical next steps.'
              : 'Share enough context for us to understand the operating challenge. We will respond with a practical next step rather than a generic sales deck.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-3 space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className="h-12 rounded-xl border-black/10 bg-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Work email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@firm.com"
                required
                className="h-12 rounded-xl border-black/10 bg-white"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="company">Firm</Label>
              <Input
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Firm name"
                required
                className="h-12 rounded-xl border-black/10 bg-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Your role</Label>
              <Input
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                placeholder="COO, CCO, Head of Operations..."
                className="h-12 rounded-xl border-black/10 bg-white"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="priority">Primary priority</Label>
            <Select
              value={formData.priority}
              onValueChange={(value) =>
                setFormData((current) => ({ ...current, priority: value }))
              }
              required
            >
              <SelectTrigger id="priority" className="h-12 rounded-xl border-black/10 bg-white">
                <SelectValue placeholder="Select the closest fit" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="client-experience">Modernising the client experience</SelectItem>
                <SelectItem value="workflow-automation">Automating operational workflows</SelectItem>
                <SelectItem value="systems-integration">Connecting fragmented systems</SelectItem>
                <SelectItem value="ai-adoption">Introducing AI with appropriate control</SelectItem>
                <SelectItem value="technology-roadmap">Defining a technology roadmap</SelectItem>
                <SelectItem value="quantum-readiness">Post-quantum readiness assessment</SelectItem>
                <SelectItem value="other">Something else</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">What is happening today?</Label>
            <Textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Describe the process, systems involved and the outcome you want to improve."
              required
              className="min-h-[140px] resize-none rounded-xl border-black/10 bg-white"
            />
          </div>

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={loading}
              className="h-12 rounded-xl border-black/10 bg-transparent px-6"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="h-12 rounded-xl bg-primary px-6 text-white hover:bg-primary-hover"
            >
              {loading ? 'Sending request…' : isQuantSafe ? 'Request assessment discussion' : 'Request review'}
              {!loading && <ArrowRight className="ml-2 h-4 w-4" />}
            </Button>
          </div>
          <p className="text-center text-xs leading-5 text-black/40">
            Your information is used only to respond to this enquiry.
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
};
