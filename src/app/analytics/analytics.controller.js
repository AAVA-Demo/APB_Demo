(function(){
'use strict';
angular.module('creditCardApp').controller('AnalyticsController',['$scope','$filter','AnalyticsService',function($scope,$filter,AnalyticsService){
var vm=this;
vm.categoryData=[];
vm.loading=true;
vm.error=null;
vm.dateRange={from:new Date(new Date().setMonth(new Date().getMonth()-12)),to:new Date()};
vm.selectedCategory=null;
vm.applyFilter=function(){
loadAnalytics();
};
vm.drillDown=function(category){
vm.selectedCategory=category;
};
function loadAnalytics(){
vm.loading=true;
AnalyticsService.getCategorySpending(vm.dateRange).then(function(data){
vm.categoryData=data;
$scope.categoryData=data;
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
}
loadAnalytics();
}]);
})();