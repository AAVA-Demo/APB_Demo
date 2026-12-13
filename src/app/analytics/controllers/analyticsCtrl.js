(function(){
'use strict';
angular.module('analyticsModule').controller('analyticsCtrl',['$scope','transactionDataService','categoryService',function($scope,transactionDataService,categoryService){
const vm=this;
vm.transactions=[];
vm.categorySpending=[];
vm.loading=true;
vm.error=null;
vm.filter={startDate:new Date(new Date().getFullYear(),new Date().getMonth(),1).toISOString().split('T')[0],endDate:new Date().toISOString().split('T')[0],categories:[],cardId:null};
vm.selectedCategory=null;
vm.categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
function loadAnalytics(){
vm.loading=true;
vm.error=null;
transactionDataService.getTransactions(vm.filter).then(transactions=>{vm.transactions=transactions;vm.categorySpending=categoryService.aggregateByCategory(transactions);vm.loading=false;$scope.$broadcast('chartDataUpdated',vm.categorySpending);}).catch(err=>{vm.error='Failed to load analytics data. Please try again.';vm.loading=false;console.error(err);});
}
vm.applyFilter=function(){loadAnalytics();};
vm.drillDownCategory=function(category){
vm.selectedCategory=category;
vm.filteredTransactions=vm.transactions.filter(t=>t.category===category);
};
vm.clearDrillDown=function(){vm.selectedCategory=null;vm.filteredTransactions=[];};
loadAnalytics();
}]);
})();