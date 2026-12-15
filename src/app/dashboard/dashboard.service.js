(function(){
'use strict';
angular.module('creditCardDashboard').service('DashboardService',['$q','CreditCardDataService','TransactionDataService','KPIAggregatorFactory',function($q,CreditCardDataService,TransactionDataService,KPIAggregatorFactory){
var vm=this;
vm.loadKPIs=function(){
var deferred=$q.defer();
$q.all({
cards:CreditCardDataService.getAllCards(),
transactions:TransactionDataService.getMonthlyTransactions()
}).then(function(results){
var kpi=KPIAggregatorFactory.aggregate(results.cards.data,results.transactions.data);
deferred.resolve(kpi);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
vm.refreshKPIs=function(){
return vm.loadKPIs();
};
}]);
})();