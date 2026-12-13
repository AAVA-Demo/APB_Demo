(function(){
'use strict';
angular.module('app.analytics').controller('AnalyticsController',['$scope','TransactionDataFactory','DataAggregationService',function($scope,TransactionDataFactory,DataAggregationService){
const vm=this;
vm.loading=true;
vm.error=null;
vm.analyticsData={categorySpends:[],monthlyTrends:[],cardWiseSpends:[]};
function init(){
TransactionDataFactory.getTransactionsForAnalytics().then(function(transactions){
vm.analyticsData=DataAggregationService.aggregateData(transactions);
vm.loading=false;
}).catch(function(){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
}
init();
}]);
})();