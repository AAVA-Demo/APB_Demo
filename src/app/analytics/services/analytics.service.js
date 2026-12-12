(function(){
'use strict';
angular.module('analyticsModule').service('AnalyticsService',['$q','TransactionDataService','AnalyticsEngineFactory',function($q,TransactionDataService,AnalyticsEngineFactory){
this.getCategorySpending=function(){
return TransactionDataService.getTransactions({months:12}).then(function(transactions){
return AnalyticsEngineFactory.aggregateByCategory(transactions);
});
};
this.getMonthlyTrends=function(){
return TransactionDataService.getTransactions({months:12}).then(function(transactions){
return AnalyticsEngineFactory.aggregateByMonth(transactions);
});
};
}]);
})();