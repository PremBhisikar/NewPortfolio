import FadeInUp from "@/components/ui/FadeInUp";
import ScrambleText from "@/components/ui/ScrambleText";

export default function ContactInfo() {
  return (
    <div className="space-y-8">
      <FadeInUp delay={0.2}>
        <h1 className="inline-block text-xs font-[590] uppercase">Contact</h1>
      </FadeInUp>
      <FadeInUp delay={0.2}>
        <p className="text-[2.8125rem] leading-none font-[590]">
          Request Project
        </p>
      </FadeInUp>
      <FadeInUp delay={0.2}>
        <p className="text-gray-600 leading-relaxed">
          Each message arrives 100% and is guaranteed to be answered. You can't
          reach me? Then you like to leave a callback request.
        </p>
      </FadeInUp>

      <div className="grid grid-cols-2">
        <FadeInUp delay={0.4} amount={0.2}>
          <div className="space-y-4">
            <h3 className="text-lg font-[590]">Office hours</h3>
            <p className="grid space-y-3 text-gray-600">
              <span>Monday & Friday:</span>
              <span>8:00 - 19:00</span>
            </p>
          </div>
        </FadeInUp>
        <FadeInUp delay={0.4} amount={0.2}>
          <div className="space-y-4">
            <h3 className="text-lg font-[590]">Direct contact</h3>
            <ul className="space-y-2">
              <li>
                <ScrambleText
                  text="+1 234 567 890"
                  size="small"
                  className="text-gray-600 border-b-(--foreground)/30 capitalize"
                />
              </li>
              <li>
                <ScrambleText
                  text="24/7 WhatsApp Chat"
                  size="small"
                  className="text-gray-600 border-b-(--foreground)/30 capitalize"
                />
              </li>
            </ul>
          </div>
        </FadeInUp>
      </div>
    </div>
  );
}
