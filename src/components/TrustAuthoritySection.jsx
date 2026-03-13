import Hipaa from "../assets/hippa.png";
import Hitrust from "../assets/iso.png";
import Pci from "../assets/eu.png";


const TrustAuthoritySection = () => {
  return (
    <section className="bg-[#ebd7fa] py-20 px-6">
      <div className="max-w-3xl mx-auto text-center">
        
        {/* Heading */}
        <h2 className="text-4xl md:text-4xl lg:text-4xl text-[#163C36] leading-relaxed ">
          SageTurtle is the leading{" "}
          <span className="bg-[#6333c7] text-white px-3 py-1 rounded-xl">
            practice
          </span>{" "}
          <span className="bg-[#6333c7] text-white px-3 py-1 rounded-xl">
            management software
          </span>{" "}
          for mental health, helping you{" "}
          <span className="bg-[#6333c7] text-white px-3 py-1 rounded-xl">
            simplify everything
          </span>{" "}
          from admin work to clinical care.
        </h2>

        {/* Compliance Badges */}
        <div className="mt-12 flex flex-wrap justify-center items-center gap-10">
          <img src={Hipaa} alt="HIPAA Compliant" className="h-10 md:h-16" />
          <img src={Hitrust} alt="ISO Certified" className="h-10 md:h-16" />
          <img src={Pci} alt="EU Compliant" className="h-10 md:h-16" />
        </div>

      </div>
    </section>
  );
};

export default TrustAuthoritySection;