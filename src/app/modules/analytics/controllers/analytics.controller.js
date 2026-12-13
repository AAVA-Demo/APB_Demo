(function(){
'use strict';
angular.module('creditCardApp.analytics').controller('AnalyticsController',['$scope','TransactionAnalyticsService',function($scope,TransactionAnalyticsService){
const vm=this;
vm.insights=null;
vm.loading=true;
vm.error=null;
vm.dateRange={from:null,to:null};
function loadInsights(){
vm.loading=true;
TransactionAnalyticsService.getSpendingInsights(vm.dateRange).then(function(insights){
vm.insights=insights;
vm.loading=false;
vm.error=null;
},function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
}
loadInsights();
vm.applyFilter=function(){
loadInsights();
};
}]);
})();