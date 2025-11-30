import connectDB from "@/lib/mongoose";

export default async function Page() {
  await connectDB();
  return <div>
    asdf
  </div>;
}
