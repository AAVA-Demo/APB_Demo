(function(){
'use strict';
angular.module('creditCardApp').service('DashboardService',['$q','CardDataService','TransactionFeedService','KpiCalculationService',function($q,CardDataService,TransactionFeedService,KpiCalculationService){
this.getKpiData=function(){
return $q.all({cards:CardDataService.getAllCards(),summary:TransactionFeedService.getCurrentMonthTransactions()}).then(function(res){
return KpiCalculationService.calculateKpis(res.cards,res.summary);
});
};
}]);
})();