(function(){
'use strict';
angular.module('dashboardModule').service('DashboardService',['$q','CreditCardFactory','TransactionFactory','KPICalculationService',function($q,CreditCardFactory,TransactionFactory,KPICalculationService){
const self=this;
self.loadKPIs=function(){
const deferred=$q.defer();
$q.all([CreditCardFactory.getCards(),TransactionFactory.getMonthlyTransactions()]).then(function(results){
const cards=results[0];
const transactions=results[1];
const kpis=KPICalculationService.calculateKPIs(cards,transactions);
deferred.resolve(kpis);
}).catch(function(err){
deferred.reject(err);
});
return deferred.promise;
};
}]);
})();