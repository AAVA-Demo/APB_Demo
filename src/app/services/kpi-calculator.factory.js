(function(){
'use strict';
angular.module('creditCardApp').factory('KpiCalculatorFactory',[function(){
return{
computeAggregates:function(cardsData){
var totalMonthlySpend=0;
var totalCreditLimit=0;
var totalOutstanding=0;
var totalAvailableCredit=0;
angular.forEach(cardsData,function(card){
totalMonthlySpend+=card.monthlySpend||0;
totalCreditLimit+=card.creditLimit||0;
totalOutstanding+=card.outstandingAmount||0;
totalAvailableCredit+=card.availableCredit||0;
});
return{
totalMonthlySpend:totalMonthlySpend,
totalCreditLimit:totalCreditLimit,
totalAvailableCredit:totalAvailableCredit,
totalOutstanding:totalOutstanding,
cards:cardsData
};
}
};
}]);
})();