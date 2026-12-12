(function(){
'use strict';
angular.module('app.analytics').controller('AnalyticsDashboardController',['$scope','TransactionAggregationService',function($scope,TransactionAggregationService){
const vm=this;
vm.aggregatedData=null;
vm.loading=true;
vm.error=null;
vm.selectedFilter='all';
TransactionAggregationService.getAggregatedData().then(function(data){
vm.aggregatedData=data;
vm.loading=false;
$scope.$apply();
}).catch(function(err){
vm.error='Failed to load analytics data.';
vm.loading=false;
$scope.$apply();
});
vm.applyFilter=function(filter){
vm.selectedFilter=filter;
};
}]);
})();