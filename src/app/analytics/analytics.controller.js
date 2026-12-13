(function(){
'use strict';
angular.module('analytics').controller('AnalyticsController',['$scope','TransactionDataService','AnalyticsEngineService','CreditCardDataService',function($scope,TransactionDataService,AnalyticsEngineService,CreditCardDataService){
var vm=this;
vm.categoryData=[];
vm.monthlyTrends=[];
vm.loading=true;
vm.selectedCard='';
vm.cards=[];
vm.startDate=new Date(2024,0,1);
vm.endDate=new Date();
function loadAnalyticsData(){
vm.loading=true;
var cardId=vm.selectedCard||null;
TransactionDataService.fetchTransactions(vm.startDate,vm.endDate,cardId).then(function(transactions){
vm.categoryData=AnalyticsEngineService.aggregateByCategory(transactions);
vm.monthlyTrends=AnalyticsEngineService.computeMonthlyTrends(transactions);
vm.loading=false;
}).catch(function(error){
console.error('Error loading analytics:',error);
vm.loading=false;
});
}
function init(){
CreditCardDataService.fetchAllCards().then(function(cards){
vm.cards=cards;
loadAnalyticsData();
});
}
vm.applyFilter=function(){
loadAnalyticsData();
};
$scope.$watch('vm.selectedCard',function(newVal,oldVal){
if(newVal!==oldVal){
loadAnalyticsData();
}
});
init();
}]);
})();