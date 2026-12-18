import { project } from '@/lib/content'
import { Icon } from '@/components/ui/Icon'
import { ActionButton } from '@/components/site/actions'

export function FloatingActions() {
  return (
    <div className="fixed right-4 bottom-4 z-30 flex items-end gap-2 sm:right-6 sm:bottom-6">
      <ActionButton
        ariaLabel="WhatsApp enquiry"
        href={project.whatsapp && `https://wa.me/${project.whatsapp}`}
        fallbackTitle="WhatsApp Enquiry"
        fallbackDetail="The official WhatsApp number has not been supplied. You can try the preview enquiry form instead."
        className="grid size-13 place-items-center rounded-full border border-white/60 bg-[#176042] text-white shadow-lg hover:bg-forest"
      >
        <Icon name="chat" size={25} />
      </ActionButton>
    </div>
  )
}
