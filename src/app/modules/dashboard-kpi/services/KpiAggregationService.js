(function(){
'use strict';
angular.module('dashboardKpiModule').service('KpiAggregationService',['CreditCardApiFactory','TransactionApiFactory','KpiCalculationService','$q',function(CreditCardApiFactory,TransactionApiFactory,KpiCalculationService,$q){
this.fetchAllKPIs=function(){
return $q.all({cards:CreditCardApiFactory.getAllCards(),transactions:TransactionApiFactory.getMonthlyTransactions()}).then(function(results){
return KpiCalculationService.computeKPIs(results.cards,results.transactions);
});
};
}]);
})();