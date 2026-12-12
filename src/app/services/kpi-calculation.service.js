(function(){
'use strict';
angular.module('creditCardApp').service('KpiCalculationService',['$http','$q',function($http,$q){
var self=this;
self.calculateKPIs=function(cards){
var kpi={totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstandingAmount:0,lastRefreshed:new Date()};
if(cards&&cards.length>0){
cards.forEach(function(card){
kpi.totalMonthlySpend+=card.monthlySpend||0;
kpi.totalCreditLimit+=card.creditLimit||0;
kpi.totalAvailableCredit+=card.availableCredit||0;
kpi.totalOutstandingAmount+=card.outstandingAmount||0;
});
}
return $q.resolve(kpi);
};
self.fetchTransactionSummary=function(){
return $http.get('/api/transactions/summary').then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
}]);
})();