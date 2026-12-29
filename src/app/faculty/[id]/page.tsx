
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import AppLayout from "@/components/AppLayout";
import { supabase } from "@/lib/supabase";

import {
  ArrowLeft,
  GraduationCap,
  BadgeCheck,
  Star,
  BookOpen,
  Building2,
  BriefcaseBusiness,
  UserRound,
  AlertCircle,
} from "lucide-react";

export default function FacultyProfilePage() {
  const params = useParams();
  const router = useRouter();

  const facultyId = params.id as string;

  const [faculty, setFaculty] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (facultyId) {
      fetchFaculty();
    }
  }, [facultyId]);

  async function fetchFaculty() {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("faculties")
      .select("*")
      .eq("id", facultyId)
      .maybeSingle();

    if (error) {
      console.error("Faculty fetch error:", error);
      setError("Unable to load faculty profile. Please try again.");
      setFaculty(null);
    } else if (!data) {
      setError("Faculty profile not found.");
      setFaculty(null);
    } else {
      setFaculty(data);
    }

    setLoading(false);
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#DCE3CC]">
        <div className="h-14 w-14 animate-spin rounded-full border-4 border-[#355E3B] border-t-transparent" />
      </div>
    );
  }

  if (error || !faculty) {
    return (
      <AppLayout>
        <section className="flex min-h-[70vh] items-center justify-center px-6">
          <div className="w-full max-w-lg rounded-3xl bg-white p-10 text-center shadow-sm">
            <AlertCircle
              size={48}
              className="mx-auto text-red-500"
            />

            <h1 className="mt-5 text-2xl font-bold text-[#1F2937]">
              Profile Unavailable
            </h1>

            <p className="mt-3 text-gray-500">
              {error || "This faculty profile could not be found."}
            </p>

            <button
              onClick={() => router.push("/faculty")}
              className="mt-8 rounded-xl bg-[#355E3B] px-6 py-3 font-medium text-white transition hover:bg-[#2d4f32]"
            >
              Back to Faculties
            </button>
          </div>
        </section>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <section className="min-h-screen bg-[#F7F8F3] px-5 py-12 md:px-10">
        <div className="mx-auto max-w-6xl">

          {/* Back Button */}
          <button
            onClick={() => router.push("/faculty")}
            className="mb-8 flex items-center gap-2 font-medium text-[#355E3B] transition hover:gap-3"
          >
            <ArrowLeft size={20} />
            Back to Faculties
          </button>

          {/* Profile Header */}
          <div className="overflow-hidden rounded-3xl bg-white shadow-sm">

            <div className="h-36 bg-gradient-to-r from-[#355E3B] to-[#78966A] md:h-48" />

            <div className="px-6 pb-8 md:px-10">

              <div className="-mt-16 flex flex-col gap-6 md:-mt-20 md:flex-row md:items-end md:justify-between">

                {/* Profile Photo */}
                <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-[#355E3B] shadow-lg md:h-40 md:w-40">
                  {faculty.profile_photo_url ? (
                    <img
                      src={faculty.profile_photo_url}
                      alt={faculty.faculty_name || "Faculty"}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <GraduationCap
                      size={64}
                      className="text-white"
                    />
                  )}
                </div>

                {/* Verification */}
                {faculty.verified && (
                  <div className="flex w-fit items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
                    <BadgeCheck size={19} />
                    Verified Faculty
                  </div>
                )}
              </div>

              {/* Name and Department */}
              <div className="mt-6">
                <h1 className="text-3xl font-bold text-[#1F2937] md:text-4xl">
                  {faculty.faculty_name || "Faculty Name"}
                </h1>

                <p className="mt-3 text-lg text-gray-500">
                  {faculty.department || "Department not specified"}
                </p>

                {faculty.college_code && (
                  <div className="mt-4 flex items-center gap-2 text-sm font-medium text-[#355E3B]">
                    <Building2 size={18} />
                    College Code: {faculty.college_code}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#EEF2E6] p-3 text-[#355E3B]">
                  <BriefcaseBusiness size={24} />
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Experience
                  </p>
                  <h2 className="text-2xl font-bold text-[#1F2937]">
                    {faculty.experience || 0} Years
                  </h2>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#EEF2E6] p-3 text-[#355E3B]">
                  <BookOpen size={24} />
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Resources Uploaded
                  </p>
                  <h2 className="text-2xl font-bold text-[#1F2937]">
                    {faculty.uploads_count || 0}
                  </h2>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-yellow-50 p-3 text-yellow-600">
                  <Star size={24} fill="currentColor" />
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Faculty Rating
                  </p>
                  <h2 className="text-2xl font-bold text-[#1F2937]">
                    {faculty.rating || 0} / 5
                  </h2>
                </div>
              </div>
            </div>

          </div>

          {/* About Faculty */}
          <div className="mt-8 rounded-3xl bg-white p-7 shadow-sm md:p-10">

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[#EEF2E6] p-3 text-[#355E3B]">
                <UserRound size={24} />
              </div>

              <h2 className="text-2xl font-bold text-[#1F2937]">
                About Faculty
              </h2>
            </div>

            <p className="mt-6 whitespace-pre-wrap text-base leading-8 text-gray-600">
              {faculty.bio ||
                "This faculty member has not added a biography yet."}
            </p>
          </div>

          {/* College Information */}
          <div className="mt-8 rounded-3xl bg-white p-7 shadow-sm md:p-10">

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[#EEF2E6] p-3 text-[#355E3B]">
                <Building2 size={24} />
              </div>

              <h2 className="text-2xl font-bold text-[#1F2937]">
                Academic Information
              </h2>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">

              <div>
                <p className="text-sm text-gray-500">
                  Department
                </p>
                <p className="mt-2 font-semibold text-[#1F2937]">
                  {faculty.department || "Not specified"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  College Code
                </p>
                <p className="mt-2 font-semibold text-[#1F2937]">
                  {faculty.college_code || "Not specified"}
                </p>
              </div>

            </div>
          </div>

          {/* Footer Navigation */}
          <div className="mt-10 text-center">
            <button
              onClick={() => router.push("/faculty")}
              className="rounded-xl border border-[#355E3B] px-8 py-3 font-semibold text-[#355E3B] transition hover:bg-[#355E3B] hover:text-white"
            >
              Explore Other Faculties
            </button>
          </div>

        </div>
      </section>
    </AppLayout>
  );
}
