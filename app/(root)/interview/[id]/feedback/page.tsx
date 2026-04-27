import Image from "next/image";
import { redirect } from "next/navigation";

import { getRandomInterviewCover } from "@/lib/utils";
import {
  getFeedbackByInterviewId,
  getInterviewById,
} from "@/lib/actions/general.action";
import { getCurrentUser } from "@/lib/actions/auth.action";
import DisplayTechIcons from "@/components/DisplayTechIcons";

const FeedbackPage = async ({ params }: RouteParams) => {
  const { id } = await params;

  const user = await getCurrentUser();

  const interview = await getInterviewById(id);
  if (!interview) redirect("/");

  const feedback = await getFeedbackByInterviewId({
    interviewId: id,
    userId: user?.id!,
  });

  if (!feedback) {
    return <p>No feedback available yet.</p>;
  }

  return (
    <>
      {/* Header */}
      <div className="flex flex-row gap-4 justify-between mb-6">
        <div className="flex flex-row gap-4 items-center max-sm:flex-col">
          <div className="flex flex-row gap-4 items-center">
            <Image
              src={getRandomInterviewCover()}
              alt="cover-image"
              width={40}
              height={40}
              className="rounded-full object-cover size-[40px]"
            />
            <h3 className="capitalize">{interview.role} Interview Feedback</h3>
          </div>

          <DisplayTechIcons techStack={interview.techstack} />
        </div>

        <p className="bg-dark-200 px-4 py-2 rounded-lg h-fit">
          {interview.type}
        </p>
      </div>

      {/* Total Score */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold">
          Total Score: {feedback.totalScore} / 100
        </h2>
      </div>

      {/* Category Scores */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Category Scores</h3>
        <div className="flex flex-col gap-3">
          {feedback.categoryScores.map((item: any) => (
            <div key={item.name} className="p-4 bg-dark-200 rounded-lg">
              <p className="font-medium">
                {item.name}: {item.score}
              </p>
              <p className="text-sm text-gray-300">{item.comment}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Strengths */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Strengths</h3>
        <ul className="list-disc ml-5">
          {feedback.strengths.map((s: string, i: number) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </div>

      {/* Improvements */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">
          Areas for Improvement
        </h3>
        <ul className="list-disc ml-5">
          {feedback.areasForImprovement.map((s: string, i: number) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </div>

      {/* Final Assessment */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Final Assessment</h3>
        <p>{feedback.finalAssessment}</p>
      </div>
    </>
  );
};

export default FeedbackPage;