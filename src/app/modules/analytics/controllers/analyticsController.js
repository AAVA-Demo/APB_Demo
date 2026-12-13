(function(){
'use strict';
angular.module('creditCardApp').controller('analyticsController',['$scope','transactionApiFactory','categoryClassificationService','categoryAggregationService',function($scope,transactionApiFactory,categoryClassificationService,categoryAggregationService){
const vm=this;
vm.loading=true;
vm.error=null;
vm.categoryData=[];
vm.selectedCategory=null;
vm.selectedCategoryTransactions=[];
vm.filters={cardIds:[],startDate:null,endDate:null};
vm.init=function(){
vm.fetchAnalytics();
};
vm.fetchAnalytics=function(){
vm.loading=true;
transactionApiFactory.getTransactions(vm.filters).then(function(transactions){
const classified=categoryClassificationService.classifyTransactions(transactions);
vm.categoryData=categoryAggregationService.aggregateByCategory(classified);
vm.loading=false;
$scope.$apply();
}).catch(function(err){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
$scope.$apply();
});
};
vm.drillDown=function(category){
vm.selectedCategory=category;
vm.selectedCategoryTransactions=category.transactions;
};
vm.clearDrillDown=function(){
vm.selectedCategory=null;
vm.selectedCategoryTransactions=[];
};
vm.init();
}]);
})();