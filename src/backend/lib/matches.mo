import List "mo:core/List";
import Types "../types/matches";
import Common "../types/common";

module {
  public func listMatches(
    matches : List.List<Types.Match>,
    filter : Types.MatchFilter,
  ) : [Types.MatchSummary] {
    Runtime.trap("not implemented");
  };

  public func getMatch(
    matches : List.List<Types.Match>,
    id : Common.MatchId,
  ) : ?Types.Match {
    Runtime.trap("not implemented");
  };

  public func addMatch(
    matches : List.List<Types.Match>,
    nextId : Nat,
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
  ) : Types.Match {
    Runtime.trap("not implemented");
  };

  public func listLeagues(matches : List.List<Types.Match>) : [Text] {
    Runtime.trap("not implemented");
  };
};
