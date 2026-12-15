(function(){
'use strict';
angular.module('app.dashboard').factory('KPIAggregationFactory',[function(){
var factory={};
factory.computeKPIs=function(cardSummaries){
var totalCreditLimit=0;
var availableCredit=0;
var outstandingAmount=0;
var monthlySpend=0;
cardSummaries.forEach(function(card){
totalCreditLimit+=card.creditLimit||0;
availableCredit+=card.availableCredit||0;
outstandingAmount+=card.outstandingAmount||0;
monthlySpend+=card.currentMonthSpend||0;
});
return{monthlySpend:monthlySpend,totalCreditLimit:totalCreditLimit,availableCredit:availableCredit,outstandingAmount:outstandingAmount,lastUpdated:new Date()};
};
return factory;
}]);
})();