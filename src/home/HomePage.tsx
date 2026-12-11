import { Link } from "react-router";
import {
  PlusCircle,
  Compass,
  Clock,
  Users,
  CheckCircle2,
  BarChart3,
  Link2,
  ArrowRight,
  Sparkles,
  FileText,
  FolderKanban,
  HelpCircle,
} from "lucide-react";

import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../components/ui/carousel";

// ============================================================================
// TypeScript Interfaces for Mock UI Preview
// ============================================================================

interface PendingGroupSurvey {
  id: string;
  title: string;
  description: string;
  groupName: string;
  questionCount: number;
  estimatedMinutes: number;
  dueLabel: string;
  isUrgent: boolean;
}

interface UserGroupItem {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  pendingCount: number;
  role: "Admin" | "Member";
}

interface OwnedSurveyItem {
  id: string;
  title: string;
  status: "Active" | "Draft" | "Expired";
  responsesCount: number;
  audienceLabel: string;
  updatedAt: string;
}

interface AnsweredSurveyItem {
  id: string;
  title: string;
  groupName: string;
  submittedAt: string;
  resultsPublic: boolean;
}

// ============================================================================
// Realistic Mock Data (English)
// ============================================================================

const PENDING_GROUP_SURVEYS: PendingGroupSurvey[] = [
  {
    id: "srv-101",
    title: "Midterm Syllabus & Pace Feedback",
    description:
      "Share your thoughts on the current linear algebra topics and problem set difficulty.",
    groupName: "Linear Algebra - Group B",
    questionCount: 8,
    estimatedMinutes: 3,
    dueLabel: "Due tomorrow",
    isUrgent: true,
  },
  {
    id: "srv-102",
    title: "Frontend Workshop Tech Stack Poll",
    description:
      "Vote on the state management and testing tools we will cover in next week's lab.",
    groupName: "React & TypeScript Devs",
    questionCount: 5,
    estimatedMinutes: 2,
    dueLabel: "Due in 3 days",
    isUrgent: false,
  },
  {
    id: "srv-103",
    title: "Sprint 4 Retrospective Check-in",
    description:
      "Anonymous team pulse check covering blockers, code review speed, and workload.",
    groupName: "Capstone Project Team",
    questionCount: 6,
    estimatedMinutes: 3,
    dueLabel: "Due in 5 days",
    isUrgent: false,
  },
  {
    id: "srv-104",
    title: "Study Group Schedule Availability",
    description:
      "Select the evening time slots that work best for weekly exam prep sessions.",
    groupName: "Algorithms & Data Structures",
    questionCount: 4,
    estimatedMinutes: 1,
    dueLabel: "Open this week",
    isUrgent: false,
  },
];

const MY_GROUPS: UserGroupItem[] = [
  {
    id: "grp-201",
    name: "Linear Algebra - Group B",
    description:
      "Official cohort space for weekly evaluations, exercises, and course polls.",
    memberCount: 38,
    pendingCount: 1,
    role: "Member",
  },
  {
    id: "grp-202",
    name: "React & TypeScript Devs",
    description:
      "Community group for sharing UI prototypes, architecture feedback, and workshops.",
    memberCount: 124,
    pendingCount: 1,
    role: "Admin",
  },
  {
    id: "grp-203",
    name: "Capstone Project Team",
    description:
      "Private workspace for sprint retrospectives and feature prioritization.",
    memberCount: 9,
    pendingCount: 1,
    role: "Admin",
  },
  {
    id: "grp-204",
    name: "Algorithms & Data Structures",
    description:
      "Peer study group focused on problem-solving drills and mock interviews.",
    memberCount: 52,
    pendingCount: 0,
    role: "Member",
  },
];

const MY_SURVEYS: OwnedSurveyItem[] = [
  {
    id: "own-301",
    title: "Developer Experience & Tooling Survey 2026",
    status: "Active",
    responsesCount: 64,
    audienceLabel: "React & TypeScript Devs",
    updatedAt: "Created 2 days ago",
  },
  {
    id: "own-302",
    title: "Point of Sale MVP Feature Prioritization",
    status: "Active",
    responsesCount: 19,
    audienceLabel: "Public Link",
    updatedAt: "Created 5 days ago",
  },
  {
    id: "own-303",
    title: "Q1 Onboarding Flow Usability Test",
    status: "Draft",
    responsesCount: 0,
    audienceLabel: "Not published yet",
    updatedAt: "Edited yesterday",
  },
  {
    id: "own-304",
    title: "Hackathon Team Matching Questionnaire",
    status: "Expired",
    responsesCount: 112,
    audienceLabel: "Public Link",
    updatedAt: "Closed Nov 28, 2026",
  },
];

const ANSWERED_SURVEYS: AnsweredSurveyItem[] = [
  {
    id: "ans-401",
    title: "Campus Library Study Hours Preference",
    groupName: "University Student Council",
    submittedAt: "Submitted Dec 9, 2026",
    resultsPublic: true,
  },
  {
    id: "ans-402",
    title: "Database Normalization Quiz Self-Assessment",
    groupName: "Database Systems - Morning",
    submittedAt: "Submitted Dec 6, 2026",
    resultsPublic: true,
  },
  {
    id: "ans-403",
    title: "End-of-Year Community Meetup Venue Vote",
    groupName: "React & TypeScript Devs",
    submittedAt: "Submitted Dec 2, 2026",
    resultsPublic: false,
  },
  {
    id: "ans-404",
    title: "Git Workflow & Branching Conventions Poll",
    groupName: "Capstone Project Team",
    submittedAt: "Submitted Nov 29, 2026",
    resultsPublic: true,
  },
];

export const HomePage = () => {
  // ============================================================================
  // Function calls / Temporary mock handlers (no real logic)
  // ============================================================================

  const handleCreateSurveyHeroMock = () => {
    console.log(
      "[Mock Action] Hero 'Create a Survey' clicked -> Navigate to /surveys/create",
    );
  };

  const handleExploreGroupsHeroMock = () => {
    console.log(
      "[Mock Action] Hero 'Browse Groups' clicked -> Navigate to /groups",
    );
  };

  const handleAnswerPendingSurveyMock = (
    surveyId: string,
    surveyTitle: string,
  ) => {
    console.log(
      `[Mock Action] Answer pending survey "${surveyTitle}" (ID: ${surveyId})`,
    );
    window.alert(`Mock Action: Opening survey form for "${surveyTitle}"`);
  };

  const handleOpenGroupMock = (groupId: string, groupName: string) => {
    console.log(`[Mock Action] Open group "${groupName}" (ID: ${groupId})`);
    window.alert(`Mock Action: Navigating to group workspace "${groupName}"`);
  };

  const handleViewSurveyResultsMock = (
    surveyId: string,
    surveyTitle: string,
  ) => {
    console.log(
      `[Mock Action] View analytics results for "${surveyTitle}" (ID: ${surveyId})`,
    );
    window.alert(`Mock Action: Opening results dashboard for "${surveyTitle}"`);
  };

  const handleCopySurveyLinkMock = (surveyId: string, surveyTitle: string) => {
    console.log(
      `[Mock Action] Copied shareable URL for "${surveyTitle}" (ID: ${surveyId})`,
    );
    window.alert(`Mock Action: Shareable link copied for "${surveyTitle}"`);
  };

  const handleViewAnsweredSummaryMock = (
    surveyId: string,
    surveyTitle: string,
  ) => {
    console.log(
      `[Mock Action] View summary of answered survey "${surveyTitle}" (ID: ${surveyId})`,
    );
    window.alert(`Mock Action: Opening summary for "${surveyTitle}"`);
  };

  const handleSeeAllSectionMock = (sectionName: string, routePath: string) => {
    console.log(
      `[Mock Action] "See all" clicked for "${sectionName}" -> Navigate to ${routePath}`,
    );
  };

  return (
    <div className="space-y-10 pb-6">
      {/* Inline keyframes for subtle continuous & hover shimmer effect on Hero */}
      <style>{`
        @keyframes heroShimmer {
          0% { transform: translateX(-120%) skewX(-20deg); }
          100% { transform: translateX(220%) skewX(-20deg); }
        }
      `}</style>

      {/* ====================================================================
          HERO BANNER (~1/3 of Outlet height, Emerald Gradient + Shine Animation)
         ==================================================================== */}
      <section
        aria-label="Welcome hero banner"
        className="group relative overflow-hidden rounded-2xl bg-linear-to-br from-emerald-700 via-emerald-600 to-teal-600 text-white min-h-[250px] sm:min-h-[280px] lg:min-h-[300px] p-6 sm:p-10 flex flex-col justify-between shadow-lg shadow-emerald-900/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-700/25"
      >
        {/* Ambient Decorative Glow Orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-2xl transition-transform duration-500 group-hover:scale-110"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-10 h-56 w-56 rounded-full bg-teal-300/15 blur-2xl"
        />

        {/* Animated Light Sweep (Shimmer) on Hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[heroShimmer_1.4s_ease-in-out]"
        />

        {/* Top Pill Tagline */}
        <div className="relative z-10 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-xs border border-white/25 px-3 py-1 text-xs font-semibold tracking-wide text-white">
            <Sparkles className="h-3.5 w-3.5 text-emerald-200" />
            <span>Group-Powered Surveys & Analytics</span>
          </span>
        </div>

        {/* Main Headline & Subtitle */}
        <div className="relative z-10 max-w-2xl my-4">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight">
            Create, share, and analyze surveys with clarity.
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-emerald-50/90 leading-relaxed">
            Organize polls by groups, collect responses in seconds, and turn
            feedback into actionable visual insights.
          </p>
        </div>

        {/* Two Primary Action Buttons */}
        <div className="relative z-10 flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
          <Button
            size="lg"
            onClick={handleCreateSurveyHeroMock}
            className="bg-white text-emerald-800 hover:bg-emerald-50 font-semibold shadow-sm transition-transform active:scale-95"
          >
            <Link to="/surveys/create">
              <PlusCircle className="h-4 w-4 mr-2 text-emerald-600" />
              <span>Create a Survey</span>
            </Link>
          </Button>

          <Button
            size="lg"
            variant="outline"
            onClick={handleExploreGroupsHeroMock}
            className="bg-white/10 text-white border-white/30 hover:bg-white/20 hover:text-white backdrop-blur-xs font-medium transition-transform active:scale-95"
          >
            <Link to="/groups">
              <Compass className="h-4 w-4 mr-2" />
              <span>Browse Groups</span>
            </Link>
          </Button>
        </div>
      </section>

      {/* ====================================================================
          ROW 1: PENDING GROUP SURVEYS (Carousel)
         ==================================================================== */}
      <section aria-labelledby="section-pending-surveys" className="space-y-4">
        <Carousel opts={{ align: "start" }} className="w-full">
          {/* Section Header + Carousel Controls */}
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-2.5">
                <h2
                  id="section-pending-surveys"
                  className="text-lg sm:text-xl font-bold tracking-tight text-slate-900"
                >
                  Pending Group Surveys
                </h2>
                <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200 hover:bg-emerald-100">
                  {PENDING_GROUP_SURVEYS.length} waiting
                </Badge>
              </div>
              <p className="text-sm text-slate-500 mt-0.5">
                Open surveys from your groups waiting for your response
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Link
                to="/search"
                onClick={() =>
                  handleSeeAllSectionMock("Pending Group Surveys", "/search")
                }
                className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-emerald-600 hover:text-emerald-700 mr-2"
              >
                <span>See all</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <CarouselPrevious className="static translate-y-0 h-9 w-9 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300" />
              <CarouselNext className="static translate-y-0 h-9 w-9 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300" />
            </div>
          </div>

          {/* Spacious Carousel Items: 1 on mobile, 2 on tablet, 3 on wide desktop */}
          <CarouselContent className="-ml-5">
            {PENDING_GROUP_SURVEYS.map((survey) => (
              <CarouselItem
                key={survey.id}
                className="pl-5 basis-full md:basis-1/2 xl:basis-1/3"
              >
                <Card className="h-full flex flex-col justify-between bg-white border-slate-200 hover:border-emerald-300 hover:shadow-md transition-all">
                  <CardHeader className="pb-3 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <Badge
                        variant="secondary"
                        className="bg-slate-100 text-slate-700 font-medium truncate max-w-[65%]"
                      >
                        <Users className="h-3 w-3 mr-1 text-emerald-600 shrink-0" />
                        <span className="truncate">{survey.groupName}</span>
                      </Badge>

                      <Badge
                        variant="outline"
                        className={
                          survey.isUrgent
                            ? "bg-amber-50 text-amber-700 border-amber-200 shrink-0"
                            : "bg-emerald-50 text-emerald-700 border-emerald-200 shrink-0"
                        }
                      >
                        {survey.dueLabel}
                      </Badge>
                    </div>

                    <CardTitle className="text-base font-semibold text-slate-900 line-clamp-1">
                      {survey.title}
                    </CardTitle>
                    <CardDescription className="text-sm text-slate-500 line-clamp-2 leading-relaxed">
                      {survey.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="pb-3">
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <HelpCircle className="h-3.5 w-3.5 text-slate-400" />
                        {survey.questionCount} questions
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-slate-400" />~
                        {survey.estimatedMinutes} min
                      </span>
                    </div>
                  </CardContent>

                  <CardFooter className="pt-2">
                    <Button
                      onClick={() =>
                        handleAnswerPendingSurveyMock(survey.id, survey.title)
                      }
                      className="w-full bg-emerald-600 text-white hover:bg-emerald-700 font-medium"
                    >
                      <span>Answer Now</span>
                      <ArrowRight className="h-4 w-4 ml-1.5" />
                    </Button>
                  </CardFooter>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </section>

      {/* ====================================================================
          ROW 2: MY GROUPS (Carousel)
         ==================================================================== */}
      <section aria-labelledby="section-my-groups" className="space-y-4">
        <Carousel opts={{ align: "start" }} className="w-full">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2
                id="section-my-groups"
                className="text-lg sm:text-xl font-bold tracking-tight text-slate-900"
              >
                My Groups
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Cohorts, classes, and teams you collaborate with
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Link
                to="/groups"
                onClick={() => handleSeeAllSectionMock("My Groups", "/groups")}
                className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-emerald-600 hover:text-emerald-700 mr-2"
              >
                <span>See all</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <CarouselPrevious className="static translate-y-0 h-9 w-9 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300" />
              <CarouselNext className="static translate-y-0 h-9 w-9 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300" />
            </div>
          </div>

          <CarouselContent className="-ml-5">
            {MY_GROUPS.map((group) => (
              <CarouselItem
                key={group.id}
                className="pl-5 basis-full md:basis-1/2 xl:basis-1/3"
              >
                <Card className="h-full flex flex-col justify-between bg-white border-slate-200 hover:border-emerald-300 hover:shadow-md transition-all">
                  <CardHeader className="pb-3 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200/80">
                        <FolderKanban className="h-5 w-5" />
                      </div>

                      <Badge
                        variant="outline"
                        className={
                          group.role === "Admin"
                            ? "bg-teal-50 text-teal-700 border-teal-200"
                            : "bg-slate-100 text-slate-700 border-slate-200"
                        }
                      >
                        {group.role}
                      </Badge>
                    </div>

                    <CardTitle className="text-base font-semibold text-slate-900 line-clamp-1 pt-1">
                      {group.name}
                    </CardTitle>
                    <CardDescription className="text-sm text-slate-500 line-clamp-2 leading-relaxed">
                      {group.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="pb-3">
                    <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100">
                      <span className="inline-flex items-center gap-1.5 text-slate-600 font-medium">
                        <Users className="h-3.5 w-3.5 text-slate-400" />
                        {group.memberCount} members
                      </span>

                      {group.pendingCount > 0 ? (
                        <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                          {group.pendingCount} active survey
                        </span>
                      ) : (
                        <span className="text-slate-400">All caught up</span>
                      )}
                    </div>
                  </CardContent>

                  <CardFooter className="pt-1">
                    <Button
                      variant="outline"
                      onClick={() => handleOpenGroupMock(group.id, group.name)}
                      className="w-full border-emerald-200 text-emerald-800 hover:bg-emerald-50 hover:text-emerald-900 font-medium"
                    >
                      Open Group
                    </Button>
                  </CardFooter>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </section>

      {/* ====================================================================
          ROW 3: MY SURVEYS (Surveys created by the user - Carousel)
         ==================================================================== */}
      <section aria-labelledby="section-my-surveys" className="space-y-4">
        <Carousel opts={{ align: "start" }} className="w-full">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2
                id="section-my-surveys"
                className="text-lg sm:text-xl font-bold tracking-tight text-slate-900"
              >
                My Surveys
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Surveys created by you and their live response counts
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Link
                to="/profile"
                onClick={() =>
                  handleSeeAllSectionMock("My Surveys", "/profile")
                }
                className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-emerald-600 hover:text-emerald-700 mr-2"
              >
                <span>See all</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <CarouselPrevious className="static translate-y-0 h-9 w-9 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300" />
              <CarouselNext className="static translate-y-0 h-9 w-9 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300" />
            </div>
          </div>

          <CarouselContent className="-ml-5">
            {MY_SURVEYS.map((survey) => {
              const badgeStyle =
                survey.status === "Active"
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : survey.status === "Draft"
                    ? "bg-slate-100 text-slate-700 border-slate-200"
                    : "bg-rose-50 text-rose-700 border-rose-200";

              return (
                <CarouselItem
                  key={survey.id}
                  className="pl-5 basis-full md:basis-1/2 xl:basis-1/3"
                >
                  <Card className="h-full flex flex-col justify-between bg-white border-slate-200 hover:border-emerald-300 hover:shadow-md transition-all">
                    <CardHeader className="pb-3 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="outline" className={badgeStyle}>
                          {survey.status}
                        </Badge>
                        <span className="text-xs text-slate-400">
                          {survey.updatedAt}
                        </span>
                      </div>

                      <CardTitle className="text-base font-semibold text-slate-900 line-clamp-2 leading-snug">
                        {survey.title}
                      </CardTitle>
                      <CardDescription className="text-xs text-slate-500">
                        Audience: {survey.audienceLabel}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="pb-3">
                      <div className="rounded-lg bg-slate-50 border border-slate-100 px-3 py-2 flex items-center justify-between">
                        <span className="text-xs text-slate-500">
                          Total Responses
                        </span>
                        <span className="text-sm font-bold text-slate-900">
                          {survey.responsesCount}
                        </span>
                      </div>
                    </CardContent>

                    <CardFooter className="pt-1 flex items-center gap-2">
                      <Button
                        variant="secondary"
                        onClick={() =>
                          handleViewSurveyResultsMock(survey.id, survey.title)
                        }
                        className="flex-1 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 font-medium"
                      >
                        <BarChart3 className="h-4 w-4 mr-1.5 text-emerald-600" />
                        <span>Results</span>
                      </Button>

                      <Button
                        variant="outline"
                        size="icon"
                        title="Copy share link"
                        onClick={() =>
                          handleCopySurveyLinkMock(survey.id, survey.title)
                        }
                        className="shrink-0 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-emerald-700"
                      >
                        <Link2 className="h-4 w-4" />
                      </Button>
                    </CardFooter>
                  </Card>
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </Carousel>
      </section>

      {/* ====================================================================
          ROW 4: ANSWERED SURVEYS (Completed history - Carousel)
         ==================================================================== */}
      <section aria-labelledby="section-answered-surveys" className="space-y-4">
        <Carousel opts={{ align: "start" }} className="w-full">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2
                id="section-answered-surveys"
                className="text-lg sm:text-xl font-bold tracking-tight text-slate-900"
              >
                Answered Surveys
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Surveys you have already completed across your groups
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Link
                to="/profile"
                onClick={() =>
                  handleSeeAllSectionMock("Answered Surveys", "/profile")
                }
                className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-emerald-600 hover:text-emerald-700 mr-2"
              >
                <span>See all</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <CarouselPrevious className="static translate-y-0 h-9 w-9 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300" />
              <CarouselNext className="static translate-y-0 h-9 w-9 border-slate-200 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300" />
            </div>
          </div>

          <CarouselContent className="-ml-5">
            {ANSWERED_SURVEYS.map((item) => (
              <CarouselItem
                key={item.id}
                className="pl-5 basis-full md:basis-1/2 xl:basis-1/3"
              >
                <Card className="h-full flex flex-col justify-between bg-white border-slate-200 hover:border-emerald-300 hover:shadow-md transition-all">
                  <CardHeader className="pb-3 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <Badge
                        variant="outline"
                        className="bg-emerald-50 text-emerald-700 border-emerald-200"
                      >
                        <CheckCircle2 className="h-3 w-3 mr-1 text-emerald-600" />
                        <span>Completed</span>
                      </Badge>

                      <span className="text-xs text-slate-400">
                        {item.submittedAt}
                      </span>
                    </div>

                    <CardTitle className="text-base font-semibold text-slate-900 line-clamp-2 leading-snug">
                      {item.title}
                    </CardTitle>
                    <CardDescription className="text-xs text-slate-500 flex items-center gap-1.5">
                      <FileText className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{item.groupName}</span>
                    </CardDescription>
                  </CardHeader>

                  <CardFooter className="pt-2">
                    <Button
                      variant="ghost"
                      onClick={() =>
                        handleViewAnsweredSummaryMock(item.id, item.title)
                      }
                      className="w-full justify-between text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 font-medium"
                    >
                      <span>
                        {item.resultsPublic
                          ? "View Public Results"
                          : "View Submission Receipt"}
                      </span>
                      <ArrowRight className="h-4 w-4 text-emerald-600" />
                    </Button>
                  </CardFooter>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </section>
    </div>
  );
};
