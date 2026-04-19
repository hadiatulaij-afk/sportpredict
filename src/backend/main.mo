import List "mo:core/List";
import Types "types/matches";
import MatchesMixin "mixins/matches-api";

actor {
  let matches = List.empty<Types.Match>();

  include MatchesMixin(matches);
};
