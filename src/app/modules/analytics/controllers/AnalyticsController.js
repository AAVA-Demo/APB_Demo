(function(){
'use strict';
angular.module('spendingAnalytics')
.controller('AnalyticsController',['$scope','AnalyticsEngineService',function($scope,AnalyticsEngineService){
var vm=this;
vm.analytics={};
vm.loading=true;
vm.error=null;
function loadAnalytics(){
vm.loading=true;
AnalyticsEngineService.getSpendingAnalytics()
.then(function(data){
vm.analytics=data;
vm.loading=false;
vm.error=null;
})
.catch(function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
}
loadAnalytics();
}]);
})();