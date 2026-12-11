(function(){
'use strict';
angular.module('creditCardApp').factory('KpiCalculatorFactory',[function(){
return{
calculateKpis:function(cards){
var totalMonthlySpend=0;
var totalCreditLimit=0;
var totalAvailableCredit=0;
var totalOutstandingAmount=0;
cards.forEach(function(card){
totalMonthlySpend+=card.monthlySpend||0;
totalCreditLimit+=card.creditLimit||0;
totalAvailableCredit+=card.availableCredit||0;
totalOutstandingAmount+=card.outstandingAmount||0;
});
return{
totalMonthlySpend:totalMonthlySpend,
totalCreditLimit:totalCreditLimit,
totalAvailableCredit:totalAvailableCredit,
totalOutstandingAmount:totalOutstandingAmount,
lastUpdated:new Date()
};
}
};
}]);
})();