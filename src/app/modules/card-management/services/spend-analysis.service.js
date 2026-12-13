(function(){
'use strict';
angular.module('cardManagementModule').service('SpendAnalysisService',['$filter',function($filter){
var vm=this;
vm.enrichWithSpendAnalysis=function(cards){
angular.forEach(cards,function(card){
card.spendPercentage=card.creditLimit>0?((card.monthlySpend||0)/card.creditLimit*100).toFixed(2):0;
card.utilizationRate=card.creditLimit>0?((card.outstandingBalance||0)/card.creditLimit*100).toFixed(2):0;
});
return cards;
};
vm.getCardComparison=function(cards){
var sorted=cards.slice().sort(function(a,b){
return(b.monthlySpend||0)-(a.monthlySpend||0);
});
return sorted;
};
}]);
SpendAnalysisService.$inject=['$filter'];
})();