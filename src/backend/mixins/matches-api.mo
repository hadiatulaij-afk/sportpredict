import List "mo:core/List";
import MatchLib "../lib/matches";
import Types "../types/matches";
import Common "../types/common";

mixin (
  matches : List.List<Types.Match>,
) {
  public query func listMatches(filter : Types.MatchFilter) : async [Types.MatchSummary] {
    Runtime.trap("not implemented");
  };

  public query func getMatch(id : Common.MatchId) : async ?Types.Match {
    Runtime.trap("not implemented");
  };

  public shared func addMatch(
    sport : Types.Sport,
    status : Types.MatchStatus,
    homeTeam : Text,
    awayTeam : Text,
    kickoffTime : Common.Timestamp,
    league : Text,
    venue : Text,
    prediction : Types.Prediction,
    homeForm : Types.TeamForm,
    awayForm : Types.TeamForm,
    headToHead : [Types.HeadToHeadEntry],
    keyStats : Types.KeyStats,
  ) : async Common.MatchId {
    Runtime.trap("not implemented");
  };

  public query func listLeagues() : async [Text] {
    Runtime.trap("not implemented");
  };
};
