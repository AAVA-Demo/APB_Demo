(function(){
'use strict';
angular.module('creditCardApp.analytics').controller('AnalyticsController',AnalyticsController);
AnalyticsController.$inject=['AnalyticsService','$scope','$filter'];
function AnalyticsController(AnalyticsService,$scope,$filter){
var vm=this;
vm.analyticsData=null;
vm.loading=true;
vm.error=null;
init();
function init(){
AnalyticsService.getSpendingAnalytics().then(function(data){
vm.analyticsData=data;
$scope.analyticsData=data;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
}
}
})();