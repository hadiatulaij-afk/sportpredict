import Common "common";

module {
  public type Sport = { #football; #basketball };

  public type MatchStatus = { #upcoming; #completed };

  public type FormResult = { #win; #draw; #loss };

  public type HeadToHeadEntry = {
    date : Common.Timestamp;
    homeTeam : Text;
    awayTeam : Text;
    homeScore : Nat;
    awayScore : Nat;
  };

  public type TeamForm = {
    teamName : Text;
    last5 : [FormResult];
  };

  public type KeyStats = {
    homeRecord : Text;
    awayRecord : Text;
    recentStreak : Text;
  };

  public type Prediction = {
    homeWinPct : Nat;
    drawPct : Nat;
    awayWinPct : Nat;
    confidenceScore : Nat;
    predictedScore : Text;
    confidenceExplanation : Text;
  };

  public type Match = {
    id : Common.MatchId;
    sport : Sport;
    status : MatchStatus;
    homeTeam : Text;
    awayTeam : Text;
    kickoffTime : Common.Timestamp;
    league : Text;
    venue : Text;
    prediction : Prediction;
    homeForm : TeamForm;
    awayForm : TeamForm;
    headToHead : [HeadToHeadEntry];
    keyStats : KeyStats;
  };

  public type MatchSummary = {
    id : Common.MatchId;
    sport : Sport;
    status : MatchStatus;
    homeTeam : Text;
    awayTeam : Text;
    kickoffTime : Common.Timestamp;
    league : Text;
    homeWinPct : Nat;
    drawPct : Nat;
    awayWinPct : Nat;
    confidenceScore : Nat;
  };

  public type MatchFilter = {
    sport : ?Sport;
    status : ?MatchStatus;
    league : ?Text;
  };
};
