(function(){
'use strict';
angular.module('creditCardApp').controller('AnalyticsController',['analyticsEngineService','drillDownService','transactionDataFactory','$scope',function(analyticsEngineService,drillDownService,transactionDataFactory,$scope){
var vm=this;
vm.analyticsData=null;
vm.drillDownData=null;
vm.selectedCategory=null;
vm.isLoading=true;
function init(){
vm.isLoading=true;
analyticsEngineService.getAnalyticsData(12).then(function(data){
vm.analyticsData=data;
vm.isLoading=false;
renderCharts();
}).catch(function(error){
vm.isLoading=false;
console.error('Error loading analytics:',error);
});
}
vm.onCategoryClick=function(category){
vm.selectedCategory=category;
drillDownService.drillDown(category).then(function(transactions){
vm.drillDownData=transactions;
});
};
function renderCharts(){
if(vm.analyticsData){
$scope.$broadcast('renderCategoryChart',vm.analyticsData.categorySpends);
$scope.$broadcast('renderTrendChart',vm.analyticsData.monthlyTrends);
}
}
init();
}]);
})();