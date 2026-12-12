(function(){
'use strict';
angular.module('dashboardModule').factory('KPIAggregationService',['CreditCardDataService','TransactionService','$q',function(CreditCardDataService,TransactionService,$q){
return{
getKPIs:function(){
var deferred=$q.defer();
$q.all({cardSummary:CreditCardDataService.getSummary(),monthlyData:TransactionService.getMonthlyData()}).then(function(results){
var kpis={monthlySpend:results.monthlyData.currentMonthSpend,totalCreditLimit:results.cardSummary.totalCreditLimit,availableCredit:results.cardSummary.totalAvailableCredit,outstandingAmount:results.cardSummary.totalOutstandingBalance,lastUpdated:new Date()};
deferred.resolve(kpis);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
};
}]);
})();