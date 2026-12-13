(function(){
'use strict';
angular.module('creditCardApp').factory('CardAggregationFactory',[function(){
return{
aggregateMetrics:function(cards){
var totalCards=cards.length;
var totalCreditLimit=0;
var totalOutstanding=0;
var totalAvailableCredit=0;
var totalMonthlySpend=0;
angular.forEach(cards,function(card){
totalCreditLimit+=card.creditLimit||0;
totalOutstanding+=card.outstandingAmount||0;
totalAvailableCredit+=card.availableCredit||0;
totalMonthlySpend+=card.monthlySpend||0;
});
return{
totalCards:totalCards,
totalCreditLimit:totalCreditLimit,
totalOutstanding:totalOutstanding,
totalAvailableCredit:totalAvailableCredit,
totalMonthlySpend:totalMonthlySpend
};
}
};
}]);
})();