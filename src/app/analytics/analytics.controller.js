(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['$scope','TransactionDataService',function($scope,TransactionDataService){
var vm=this;
vm.categoryData=[];
vm.monthlyTrends=[];
vm.loading=true;
vm.activeView='category';
vm.switchView=switchView;
function loadCategorySpending(){
TransactionDataService.getCategoryWiseSpending().then(function(data){
vm.categoryData=data;
vm.loading=false;
},function(error){
console.error('Error loading category spending:',error);
vm.loading=false;
});
}
function loadMonthlyTrends(){
TransactionDataService.getMonthlyTrends().then(function(data){
vm.monthlyTrends=data;
},function(error){
console.error('Error loading monthly trends:',error);
});
}
function switchView(view){
vm.activeView=view;
}
loadCategorySpending();
loadMonthlyTrends();
}]);
})();