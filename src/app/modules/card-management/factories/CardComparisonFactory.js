(function(){
'use strict';
angular.module('cardManagement').factory('CardComparisonFactory',[function(){
return{
compare:function(cards){
if(!cards||cards.length===0){
return null;
}
var comparison={
cards:cards,
totalCreditLimit:0,
totalOutstanding:0,
totalMonthlySpend:0,
averageUtilization:0
};
var totalUtil=0;
cards.forEach(function(card){
comparison.totalCreditLimit+=card.creditLimit||0;
comparison.totalOutstanding+=card.outstandingBalance||0;
comparison.totalMonthlySpend+=card.monthlySpend||0;
totalUtil+=parseFloat(card.utilizationRate)||0;
});
if(cards.length>0){
comparison.averageUtilization=(totalUtil/cards.length).toFixed(2);
}
return comparison;
}
};
}]);
})();