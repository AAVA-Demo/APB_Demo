(function(){
'use strict';
angular.module('cardMonitoringModule').service('SpendAnalysisService',SpendAnalysisService);
SpendAnalysisService.$inject=['$filter'];
function SpendAnalysisService($filter){
var vm=this;
vm.calculateMetrics=function(cards){
return cards.map(function(card){
card.utilizationRate=card.creditLimit>0?(card.currentBalance/card.creditLimit*100):0;
return card;
});
};
vm.calculateSpendMetrics=function(transactions){
var total=transactions.reduce(function(sum,t){return sum+t.amount;},0);
var avg=transactions.length>0?total/transactions.length:0;
var categoryCount={};
transactions.forEach(function(t){
categoryCount[t.category]=(categoryCount[t.category]||0)+1;
});
var topCategory=Object.keys(categoryCount).reduce(function(a,b){return categoryCount[a]>categoryCount[b]?a:b;},'');
return{totalSpend:total,averageTransaction:avg,transactionCount:transactions.length,topCategory:topCategory};
};
}
})();