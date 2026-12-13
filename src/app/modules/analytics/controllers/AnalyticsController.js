(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['$scope','AnalyticsService',function($scope,AnalyticsService){
const vm=this;
vm.categoryData=[];
vm.trendData=[];
vm.loading=true;
vm.init=function(){
const dateRange={from:new Date(2024,0,1),to:new Date()};
AnalyticsService.getCategorySpending(dateRange).then(function(data){
vm.categoryData=data;
vm.loading=false;
$scope.$apply();
}).catch(function(error){
console.error('Error loading analytics:',error);
vm.loading=false;
});
};
vm.init();
}]);
})();