(function(){
'use strict';
angular.module('spendingAnalyticsModule').controller('SpendingAnalyticsController',['$scope','SpendingAnalyticsService',function($scope,SpendingAnalyticsService){
const vm=this;
vm.categorySpend=[];
vm.monthlySpend=[];
vm.loading=true;
vm.error=null;
vm.selectedCategory=null;
vm.loadData=function(){
vm.loading=true;
const dateRange={from:new Date(new Date().setMonth(new Date().getMonth()-6)),to:new Date()};
SpendingAnalyticsService.getSpendingData(dateRange).then(function(result){
vm.categorySpend=result.categorySpend;
vm.monthlySpend=result.monthlySpend;
vm.loading=false;
},function(err){
vm.error='Failed to load spending data';
vm.loading=false;
});
};
vm.selectCategory=function(category){
vm.selectedCategory=category;
};
vm.loadData();
}]);
})();