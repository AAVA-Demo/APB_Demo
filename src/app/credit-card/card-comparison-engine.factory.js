(function(){
'use strict';
angular.module('creditCard.multiManagement').factory('CardComparisonEngineFactory',[function(){
return{
compareCards:function(cards){
if(!cards||cards.length<2){return null;}
var totalLimit=cards.reduce(function(sum,c){return sum+(c.creditLimit||0);},0);
var totalAvailable=cards.reduce(function(sum,c){return sum+(c.availableCredit||0);},0);
var totalSpend=cards.reduce(function(sum,c){return sum+(c.monthlySpend||0);},0);
return{cards:cards,comparisonMetrics:{totalCreditLimit:totalLimit,totalAvailableCredit:totalAvailable,totalMonthlySpend:totalSpend}};
}
};
}]);
})();