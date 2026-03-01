import Hipaa from "../assets/Hippa.svg";
import Hitrust from "../assets/Hitrust.svg";
import Pci from "../assets/Pci.svg";


const TrustAuthoritySection = () => {
  return (
    <section className="bg-[#EDE7DA] py-20 px-6">
      <div className="max-w-3xl mx-auto text-center">
        
        {/* Heading */}
        <h2 className="text-4xl md:text-4xl lg:text-4xl text-[#163C36] leading-tight">
          SimplePractice is the leading{" "}
          <span className="bg-[#F4CF5D] px-3 py-1 rounded-xl">
            practice
          </span>{" "}
          <span className="bg-[#F4CF5D] px-3 py-1 rounded-xl">
            management software
          </span>{" "}
          for mental health, helping you{" "}
          <span className="bg-[#F4CF5D] px-3 py-1 rounded-xl">
            simplify everything
          </span>{" "}
          from admin work to clinical care.
        </h2>

        {/* Compliance Badges */}
        <div className="mt-12 flex flex-wrap justify-center items-center gap-10">
          <img src={Hipaa} alt="HIPAA Compliant" className="h-10 md:h-12" />
          <img src={Hitrust} alt="HITRUST Certified" className="h-10 md:h-12" />
          <img src={Pci} alt="PCI Compliant" className="h-10 md:h-12" />
        </div>

      </div>
    </section>
  );
};

export default TrustAuthoritySection;