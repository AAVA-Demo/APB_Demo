(function(){
'use strict';
angular.module('spendingAnalyticsModule').controller('SpendingAnalyticsController',['$scope','SpendingAnalyticsService',function($scope,SpendingAnalyticsService){
const vm=this;
vm.categorySpends=[];
vm.monthlySpends=[];
vm.loading=true;
vm.init=function(){
const dateRange={from:new Date(2024,0,1),to:new Date()};
SpendingAnalyticsService.getSpendingData(dateRange).then(function(data){
vm.categorySpends=data.categorySpends;
vm.monthlySpends=data.monthlySpends;
vm.loading=false;
$scope.$apply();
}).catch(function(error){
console.error('Error loading spending analytics:',error);
vm.loading=false;
});
};
vm.init();
}]);
})();