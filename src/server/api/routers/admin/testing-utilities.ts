import { adminProcedure, createTRPCRouter } from "~/server/api/trpc";

export const testingUtilitiesRouter = createTRPCRouter({
  debugTeamSchedules: adminProcedure.query(async ({ ctx }) => {
    const teams = await ctx.db.team.findMany({
      include: {
        members: {
          select: {
            id: true,
            name: true,
            email: true,
            interviewTime: true,
            interviewArea: true,
          },
        },
        rounds: {
          where: { isVisible: true },
          include: { challenges: true },
          orderBy: { number: "asc" },
        },
      },
      orderBy: { name: "asc" },
    });

    return teams.map((team) => ({
      name: team.name,
      members: team.members,
      rounds: team.rounds.map((round) => ({
        number: round.number,
        challenges: round.challenges.map((challenge) => ({
          name: challenge.name,
          time: challenge.time,
          timeString: challenge.time.toISOString(),
        })),
      })),
    }));
  }),
});
