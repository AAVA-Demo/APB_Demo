(function(){
'use strict';
angular.module('creditCardApp').service('CardComparisonService',[function(){
var self=this;
self.calculatePortfolioMetrics=function(cards,summaries){
var enriched=cards.map(function(card){
var summary=summaries.find(function(s){return s.cardId===card.cardId;})||{};
return angular.extend({},card,summary);
});
return enriched;
};
}]);
CardComparisonService.$inject=[];
})();