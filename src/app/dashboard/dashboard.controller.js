(function(){
'use strict';
angular.module('creditCardApp').controller('DashboardController',['$scope','KpiAggregationService','CreditCardDataService',DashboardController]);
function DashboardController($scope,KpiAggregationService,CreditCardDataService){
var vm=this;
vm.kpis={};
vm.cards=[];
vm.loading=true;
activate();
function activate(){
loadKpis();
loadCards();
}
function loadKpis(){
KpiAggregationService.getKpis().then(function(data){
vm.kpis=data;
vm.loading=false;
},function(error){
vm.loading=false;
});
}
function loadCards(){
CreditCardDataService.getCards().then(function(cards){
vm.cards=cards;
});
}
}
})();