(function(){
'use strict';
angular.module('creditCardApp').controller('categoryController',['analyticsService','transactionService','$scope','$stateParams',function(analyticsService,transactionService,$scope,$stateParams){
const vm=this;
vm.categoryName=$stateParams.categoryName;
vm.transactions=[];
vm.categoryTotal=0;
vm.loading=true;
vm.error=null;
function loadCategoryDetails(){
vm.loading=true;
const dateRange={startDate:new Date(new Date().setMonth(new Date().getMonth()-12)),endDate:new Date()};
transactionService.getTransactions(dateRange).then(function(transactions){
vm.transactions=transactions.filter(function(t){return t.category===vm.categoryName;});
vm.categoryTotal=vm.transactions.reduce(function(sum,t){return sum+t.amount;},0);
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load category details';
vm.loading=false;
});
}
loadCategoryDetails();
}]);
})();