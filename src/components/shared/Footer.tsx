import ScrambleText from "@/components/ui/ScrambleText";
import Divider from "@/components/ui/Divider";
import FadeInUp from "@/components/ui/FadeInUp";

const Footer = () => {
  return (
    <footer className="relative font-sans bg-black text-white">
      <div className="w-[90%] container max-w-7xl mx-auto">
        <div className="grid py-[6.25rem]">
          {/* Animated underline border */}
          <div className="mb-[3.125rem]">
            <Divider className="bg-[#ededed]/30" />
          </div>

          <div className="pt-[1.875rem]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-lg:text-sm">
              {/* Brand */}
              <FadeInUp>
                <div>
                  <h3 className="text-lg font-semibold mb-4">klmnko.</h3>
                  <p className="text-gray-400 text-base leading-relaxed font-medium">
                    Creating impactful digital experiences with modern design
                    and clean code.
                  </p>
                </div>
              </FadeInUp>

              {/* Contact */}
              <FadeInUp>
                <div className="grid">
                  <div className="lg:ml-auto">
                    <h3 className="text-lg font-semibold mb-4">Contact</h3>
                    <ul className="text-gray-400 space-y-1">
                      <li>
                        <ScrambleText
                          variant="outlined"
                          size="small"
                          text="Email: contact@klmnko.com"
                          className="border-b-transparent lowercase text-gray-400 font-medium hover:text-[#e06100]"
                        />
                      </li>
                      <li>
                        <ScrambleText
                          variant="outlined"
                          size="small"
                          text="Phone: +1 234 567 890"
                          className="border-b-transparent capitalize text-gray-400 font-medium hover:text-[#e06100]"
                        />
                      </li>
                      <li>
                        <ScrambleText
                          variant="outlined"
                          size="small"
                          text="Location: Remote / Global"
                          className="border-b-transparent capitalize text-gray-400 font-medium hover:text-[#e06100]"
                        />
                      </li>
                    </ul>
                  </div>
                </div>
              </FadeInUp>

              {/* Accessibility */}
              <FadeInUp>
                <div className="grid">
                  <div className="lg:ml-auto">
                    <h3 className="text-lg font-semibold mb-4">
                      Accessibility
                    </h3>
                    <ul className="text-gray-400 space-y-1">
                      <li>
                        <ScrambleText
                          variant="outlined"
                          size="small"
                          text="Keyboard Navigation"
                          className="border-b-transparent capitalize text-gray-400 font-medium hover:text-[#e06100]"
                        />
                      </li>
                      <li>
                        <ScrambleText
                          variant="outlined"
                          size="small"
                          text="Screen Reader Support"
                          className="border-b-transparent capitalize text-gray-400 font-medium hover:text-[#e06100]"
                        />
                      </li>
                      <li>
                        <ScrambleText
                          variant="outlined"
                          size="small"
                          text="Accessible Design"
                          className="border-b-transparent capitalize text-gray-400 font-medium hover:text-[#e06100]"
                        />
                      </li>
                    </ul>
                  </div>
                </div>
              </FadeInUp>

              {/* Legal */}
              <FadeInUp>
                <div className="grid">
                  <div className="lg:ml-auto">
                    <h3 className="text-lg font-semibold mb-4">Legal</h3>
                    <ul className="text-gray-400 space-y-1">
                      <li>
                        <ScrambleText
                          variant="outlined"
                          size="small"
                          text="Privacy Policy"
                          className="border-b-transparent capitalize text-gray-400 font-medium hover:text-[#e06100]"
                        />
                      </li>
                      <li>
                        <ScrambleText
                          variant="outlined"
                          size="small"
                          text="Terms of Service"
                          className="border-b-transparent capitalize text-gray-400 font-medium hover:text-[#e06100]"
                        />
                      </li>
                      <li>
                        <ScrambleText
                          variant="outlined"
                          size="small"
                          text="Cookies"
                          className="border-b-transparent capitalize text-gray-400 font-medium hover:text-[#e06100]"
                        />
                      </li>
                    </ul>
                  </div>
                </div>
              </FadeInUp>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pb-12 pt-6 max-lg:text-sm text-gray-500 flex flex-wrap justify-between gap-4">
          <FadeInUp>
            © {new Date().getFullYear()} Alexander Klimenko All rights reserved.
          </FadeInUp>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
