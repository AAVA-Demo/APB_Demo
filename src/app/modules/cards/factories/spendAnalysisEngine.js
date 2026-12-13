(function(){
'use strict';
angular.module('cardManagementModule').factory('SpendAnalysisEngine',[function(){
const factory={};
factory.computeSummaries=function(cards){
return cards.map(function(card){
const utilizationPercentage=card.creditLimit>0?((card.creditLimit-card.availableCredit)/card.creditLimit)*100:0;
return{
cardId:card.id,
totalSpend:card.monthlySpend||0,
utilizationPercentage:utilizationPercentage.toFixed(2),
transactionCount:card.transactionCount||0,
lastTransactionDate:card.lastTransactionDate||null
};
});
};
return factory;
}]);
})();