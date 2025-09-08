import { PageLayout } from "@/layouts/page";
import { IntroductoryForm } from "./introductory-form";


export const IntroductoryPage = () => {

  return (
    <PageLayout>
      <div className="flex items-center justify-center  w-full">
        <IntroductoryForm/>
      </div>
    </PageLayout>
  );
};
