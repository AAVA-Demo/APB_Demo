(function(){
'use strict';
angular.module('app.dashboard').factory('KPICalculationFactory',[function(){
return{
calculateKPIs:function(creditCards){
var totalMonthlySpend=0;
var totalCreditLimit=0;
var totalAvailableCredit=0;
var totalOutstandingAmount=0;
var currency='USD';
if(creditCards&&creditCards.length>0){
currency=creditCards[0].currency||'USD';
creditCards.forEach(function(card){
totalMonthlySpend+=card.monthlySpend||0;
totalCreditLimit+=card.creditLimit||0;
totalAvailableCredit+=card.availableCredit||0;
totalOutstandingAmount+=card.outstandingAmount||0;
});
}
return{
totalMonthlySpend:totalMonthlySpend,
totalCreditLimit:totalCreditLimit,
totalAvailableCredit:totalAvailableCredit,
totalOutstandingAmount:totalOutstandingAmount,
currency:currency
};
}
};
}]);
})();