(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',DashboardController);
DashboardController.$inject=['$scope','DataAggregationService','AuthService','CreditCardDataFactory'];
function DashboardController($scope,DataAggregationService,AuthService,CreditCardDataFactory){
const vm=this;
vm.kpis={};
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.refresh=refresh;
init();
function init(){
AuthService.validateSession().then(function(){
return loadDashboardData();
},function(error){
vm.error='Session expired. Please login again.';
vm.loading=false;
});
}
function loadDashboardData(){
vm.loading=true;
vm.error=null;
DataAggregationService.getAggregatedKPIs().then(function(kpis){
vm.kpis=kpis;
return CreditCardDataFactory.fetchAllCards();
}).then(function(cards){
vm.cards=cards;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
}
function refresh(){
CreditCardDataFactory.clearCache();
loadDashboardData();
}
}
})();