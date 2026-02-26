"use client";
import { useParams } from "next/navigation";

export default function page() {
  const params = useParams();
  console.log(params);
  return <div className="mt-20">services</div>;
}
