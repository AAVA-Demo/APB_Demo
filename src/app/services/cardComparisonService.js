(function(){
'use strict';
angular.module('creditCardApp').service('CardComparisonService',[function(){
var self=this;
self.compareCards=function(cards,trends){
var comparison={cards:cards,comparisonMetrics:{highestSpend:{cardId:null,amount:0},lowestUtilization:{cardId:null,rate:100},mostTransactions:{cardId:null,count:0}}};
cards.forEach(function(card){
if(card.currentMonthSpend>comparison.comparisonMetrics.highestSpend.amount){
comparison.comparisonMetrics.highestSpend={cardId:card.cardId,amount:card.currentMonthSpend};
}
var utilRate=(card.outstandingAmount/card.creditLimit)*100;
if(utilRate<comparison.comparisonMetrics.lowestUtilization.rate){
comparison.comparisonMetrics.lowestUtilization={cardId:card.cardId,rate:utilRate};
}
});
return comparison;
};
}]);
})();