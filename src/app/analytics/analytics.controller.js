(function(){
'use strict';
angular.module('creditCardApp').controller('AnalyticsController',['$scope','$filter','TransactionDataService','AggregationService',function($scope,$filter,TransactionDataService,AggregationService){
var vm=this;
vm.analyticsData={};
vm.selectedCategoryDetails=null;
vm.loading=true;
vm.error=null;
vm.filter={months:12,cardId:null};
function init(){
loadAnalytics();
}
function loadAnalytics(){
TransactionDataService.getCategorizedTransactions(vm.filter.months).then(function(data){
vm.analyticsData=AggregationService.calculateCategoryTotals(data);
vm.loading=false;
},function(error){
vm.error='Failed to load analytics';
vm.loading=false;
});
}
vm.onCategorySelected=function(category){
var filtered=AggregationService.filterByCategory(category,vm.analyticsData);
vm.selectedCategoryDetails=filtered;
};
vm.filterByCard=function(cardId){
vm.filter.cardId=cardId;
loadAnalytics();
};
$scope.$watch('vm.filter.months',function(newVal,oldVal){
if(newVal!==oldVal){
loadAnalytics();
}
});
init();
}]);
})();