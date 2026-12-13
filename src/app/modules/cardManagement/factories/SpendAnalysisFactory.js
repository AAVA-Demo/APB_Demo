(function(){
'use strict';
angular.module('cardManagement.module').factory('SpendAnalysisFactory',[function(){
var factory={analyzeSpend:analyzeSpend};
return factory;
function analyzeSpend(transactions,card){
var totalSpend=transactions.reduce(function(sum,txn){return sum+txn.amount;},0);
var utilizationPercentage=card.creditLimit>0?(card.outstandingAmount/card.creditLimit)*100:0;
return{cardId:card.cardId,totalSpend:totalSpend,utilizationPercentage:utilizationPercentage};
}
}]);
})();