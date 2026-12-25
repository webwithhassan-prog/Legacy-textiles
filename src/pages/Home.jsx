import HeroFilms from "../components/HeroFilms";
import StagePanels from "../components/StagePanels";
import ClothCloseUps from "../components/ClothCloseUps";
import ProblemFinder from "../components/ProblemFinder";
import WhyUs from "../components/WhyUs";
import CtaBand from "../components/CtaBand";

export default function Home() {
  return (
    <>
      <HeroFilms />
      <StagePanels />
      <ProblemFinder />
      <WhyUs />
      <ClothCloseUps />
      <CtaBand />
    </>
  );
}
