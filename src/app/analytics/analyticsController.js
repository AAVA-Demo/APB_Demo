(function(){
'use strict';
angular.module('creditCardApp').controller('AnalyticsController',['$scope','transactionDataService','dataAggregationService','toastr',function($scope,transactionDataService,dataAggregationService,toastr){
var vm=this;
vm.loading=true;
vm.categoryData=null;
vm.monthlyData=null;
vm.cardData=null;
function loadAnalyticsData(){
vm.loading=true;
var userId='user123';
var period='12months';
transactionDataService.getTransactions(userId,period).then(function(transactions){
vm.categoryData=dataAggregationService.aggregateByCategory(transactions);
vm.monthlyData=dataAggregationService.aggregateByMonth(transactions);
vm.cardData=dataAggregationService.aggregateByCard(transactions);
vm.loading=false;
}).catch(function(error){
vm.loading=false;
toastr.error('Failed to load analytics data','Error');
console.error('Analytics load error:',error);
});
}
loadAnalyticsData();
}]);
})();