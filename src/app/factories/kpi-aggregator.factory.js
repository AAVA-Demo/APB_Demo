(function(){
'use strict';
angular.module('creditCardApp').factory('KPIAggregatorFactory',[function(){
return{
aggregateKPIs:function(cards){
if(!cards||cards.length===0){
return{
totalMonthlySpend:0,
totalCreditLimit:0,
totalAvailableCredit:0,
totalOutstanding:0,
cardCount:0,
lastRefreshed:new Date()
};
}
var totalMonthlySpend=0;
var totalCreditLimit=0;
var totalAvailableCredit=0;
var totalOutstanding=0;
cards.forEach(function(card){
totalMonthlySpend+=card.monthlySpend||0;
totalCreditLimit+=card.creditLimit||0;
totalAvailableCredit+=card.availableCredit||0;
totalOutstanding+=card.outstandingAmount||0;
});
return{
totalMonthlySpend:totalMonthlySpend,
totalCreditLimit:totalCreditLimit,
totalAvailableCredit:totalAvailableCredit,
totalOutstanding:totalOutstanding,
cardCount:cards.length,
lastRefreshed:new Date()
};
}
};
}]);
})();