(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['$scope','TransactionDataFactory','CategorizationService','AnalyticsCalculationService',function($scope,TransactionDataFactory,CategorizationService,AnalyticsCalculationService){
var vm=this;
vm.categoryData=[];
vm.trendData=[];
vm.loading=true;
vm.error=null;
vm.init=function(){
TransactionDataFactory.getTransactions().then(function(transactions){
var categorized=CategorizationService.categorizeTransactions(transactions);
vm.categoryData=AnalyticsCalculationService.calculateCategorySpend(categorized);
vm.trendData=AnalyticsCalculationService.calculateMonthlyTrend(categorized);
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data. Please try again later.';
vm.loading=false;
});
};
vm.init();
}]);
})();