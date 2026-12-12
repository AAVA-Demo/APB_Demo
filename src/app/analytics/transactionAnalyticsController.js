(function(){
'use strict';
angular.module('creditCardApp.analytics').controller('TransactionAnalyticsController',['TransactionDataFactory','CategorizationService','AnalyticsEngineService','$scope',function(TransactionDataFactory,CategorizationService,AnalyticsEngineService,$scope){
var vm=this;
vm.chartData=null;
vm.loading=true;
vm.error=null;
vm.dateRange={from:new Date(new Date().setMonth(new Date().getMonth()-12)),to:new Date()};
vm.loadTransactionAnalytics=function(){
vm.loading=true;
vm.error=null;
TransactionDataFactory.getTransactions(vm.dateRange).then(function(transactions){
var categorized=CategorizationService.categorizeTransactions(transactions);
var insights=AnalyticsEngineService.calculateInsights(categorized);
vm.chartData=insights;
vm.loading=false;
},function(error){
vm.error='Failed to load transaction analytics.';
vm.loading=false;
});
};
vm.loadTransactionAnalytics();
}]);
})();