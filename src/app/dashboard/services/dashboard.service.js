(function(){
'use strict';
angular.module('dashboardModule').service('DashboardService',['$q','KPIAggregationService','CreditCardDataFactory','TransactionDataFactory',function($q,KPIAggregationService,CreditCardDataFactory,TransactionDataFactory){
this.loadDashboardKPIs=function(){
const cardPromise=CreditCardDataFactory.fetchCards();
const transactionPromise=TransactionDataFactory.fetchCurrentMonthTransactions();
return $q.all([cardPromise,transactionPromise]).then(function(results){
const cards=results[0];
const transactions=results[1];
return KPIAggregationService.aggregateKPIs(cards,transactions);
}).catch(function(error){
console.error('Dashboard KPI load error:',error);
return{
monthlySpend:0,
totalCreditLimit:0,
availableCredit:0,
outstandingAmount:0,
lastRefreshed:new Date(),
cardCount:0,
error:true
};
});
};
}]);
})();