"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import {
  Home,
  Calendar,
  Mail,
  FileText,
  Briefcase,
  User,
  MessageSquare,
  Newspaper,
  Settings,
  Gift,
  CreditCard,
  Clock,
  Code,
  Moon,
  Sun,
  Package,
  Ticket,
  Award,
  Send,
  ScrollText,
  Palette,
  Shield,
} from "lucide-react"

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import { useI18n } from "@/lib/i18n"
import { useTheme } from "next-themes"

export function CommandDialogDemo() {
  const [open, setOpen] = React.useState(false)
  const router = useRouter()
  const { t } = useI18n()
  const { resolvedTheme, setTheme } = useTheme()

  // Function to toggle between dark and light theme
  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }

  // Navigation helper
  const navigate = (path: string) => {
    router.push(path)
    setOpen(false)
  }

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "j" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  // Determine the shortcut key symbol based on platform
  const [shortcutKey, setShortcutKey] = React.useState('Ctrl + ')

  React.useEffect(() => {
    if (/Mac/i.test(navigator.platform)) {
      setShortcutKey('⌘ +')
    }
  }, [])

  return (
    <>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder={t.command.searchPlaceholder} />
        <CommandList>
          <CommandEmpty>{t.command.noResults}</CommandEmpty>
          
          <CommandGroup heading={t.command.mainPages}>
            <CommandItem onSelect={() => navigate("/")}>
              <Home />
              <span>{t.command.home}</span>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/blog")}>
              <Newspaper />
              <span>{t.command.blog}</span>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/projetos")}>
              <Code />
              <span>{t.command.projects}</span>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/produtos")}>
              <Package />
              <span>{t.command.products}</span>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/services")}>
              <Briefcase />
              <span>{t.command.services}</span>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/event")}>
              <Ticket />
              <span>{t.command.events}</span>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/papers")}>
              <FileText />
              <span>{t.command.papers}</span>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />
          
          <CommandGroup heading={t.command.about}>
            <CommandItem onSelect={() => navigate("/about")}>
              <User />
              <span>{t.command.aboutMe}</span>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/cv")}>
              <FileText />
              <span>{t.command.resume}</span>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/about/timeline")}>
              <Clock />
              <span>{t.command.timeline}</span>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/about/coverLetter")}>
              <Mail />
              <span>{t.command.coverLetter}</span>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/about/certificates")}>
              <Award />
              <span>{t.command.certificates}</span>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />
          
          <CommandGroup heading={t.command.interaction}>
            <CommandItem onSelect={() => navigate("/contato")}>
              <Mail />
              <span>{t.command.contact}</span>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/contato/proposta")}>
              <Send />
              <span>{t.command.proposal}</span>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/agendar")}>
              <Calendar />
              <span>{t.command.schedule}</span>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/event/convide-me")}>
              <Ticket />
              <span>{t.command.inviteMe}</span>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/feedbacks")}>
              <MessageSquare />
              <span>{t.command.feedbacks}</span>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/newsletter")}>
              <Newspaper />
              <span>{t.command.newsletter}</span>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />
          
          <CommandGroup heading={t.command.others}>
            <CommandItem onSelect={() => navigate("/contratos")}>
              <FileText />
              <span>{t.command.contracts}</span>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/sponsors")}>
              <Gift />
              <span>{t.command.supporters}</span>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/pagamentos")}>
              <CreditCard />
              <span>{t.command.payments}</span>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/changelog")}>
              <ScrollText />
              <span>{t.command.changelog}</span>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/design")}>
              <Palette />
              <span>{t.command.design}</span>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/privacy")}>
              <Shield />
              <span>{t.command.privacy}</span>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/setup")}>
              <Settings />
              <span>{t.command.setup}</span>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />
          
          <CommandGroup heading={t.command.theme}>
            <CommandItem onSelect={toggleTheme}>
              <Moon />
              <span>{t.command.toggleTheme}</span>
              <CommandShortcut>{shortcutKey}T</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}
