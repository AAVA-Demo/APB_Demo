(function(){
'use strict';
angular.module('creditCardApp.analytics').controller('AnalyticsController',AnalyticsController);
AnalyticsController.$inject=['$scope','$filter','DataAggregationService'];
function AnalyticsController($scope,$filter,DataAggregationService){
var vm=this;
vm.analytics=null;
vm.loading=true;
vm.error=null;
vm.selectedCategory=null;
vm.dateRange={start:getDefaultStartDate(),end:new Date()};
vm.categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
vm.applyFilter=applyFilter;
vm.clearFilter=clearFilter;
vm.updateDateRange=updateDateRange;
init();
function init(){
loadAnalytics();
}
function loadAnalytics(){
vm.loading=true;
vm.error=null;
DataAggregationService.getAnalytics(vm.dateRange).then(function(data){
vm.analytics=data;
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load analytics. Please try again.';
vm.loading=false;
});
}
function applyFilter(category){
vm.selectedCategory=category;
if(category){
vm.filteredAnalytics={
categorySpending:vm.analytics.categorySpending.filter(function(c){return c.category===category;}),
monthlyTrends:vm.analytics.monthlyTrends.map(function(m){
return{
month:m.month,
totalSpend:m.categoryBreakdown.filter(function(cb){return cb.category===category;}).reduce(function(sum,cb){return sum+cb.totalAmount;},0),
categoryBreakdown:m.categoryBreakdown.filter(function(cb){return cb.category===category;})
};
})
};
}else{
vm.filteredAnalytics=null;
}
}
function clearFilter(){
vm.selectedCategory=null;
vm.filteredAnalytics=null;
}
function updateDateRange(start,end){
vm.dateRange={start:start,end:end};
loadAnalytics();
}
function getDefaultStartDate(){
var date=new Date();
date.setMonth(date.getMonth()-12);
return date;
}
}
})();