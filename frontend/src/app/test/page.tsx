import { getUserStatus } from "@/utils/new/helpers";

const TestPage = async () => {
  const user = await getUserStatus();

  return <div>Test Page</div>;
};

export default TestPage;
