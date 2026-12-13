(function(){
'use strict';
angular.module('creditCardApp').controller('CardManagementController',['CardRepositoryFactory','AuthService','$scope','$filter',function(CardRepositoryFactory,AuthService,$scope,$filter){
var vm=this;
vm.portfolio=null;
vm.filteredCards=[];
vm.loading=true;
vm.error=null;
vm.filters={cardType:'',issuer:'',status:'',sortBy:'monthlySpend'};
vm.selectedCard=null;
function loadCards(){
vm.loading=true;
CardRepositoryFactory.getUserCards('user123').then(function(portfolio){
vm.portfolio=portfolio;
vm.filteredCards=portfolio.cards;
applyFilters();
vm.loading=false;
vm.error=null;
},function(error){
vm.error='Failed to load credit cards. Please try again.';
vm.loading=false;
});
}
function applyFilters(){
var filtered=vm.portfolio.cards;
if(vm.filters.cardType){filtered=$filter('filter')(filtered,{cardType:vm.filters.cardType});}
if(vm.filters.issuer){filtered=$filter('filter')(filtered,{issuerName:vm.filters.issuer});}
if(vm.filters.status){filtered=$filter('filter')(filtered,{status:vm.filters.status});}
if(vm.filters.sortBy){filtered=$filter('orderBy')(filtered,'-'+vm.filters.sortBy);}
vm.filteredCards=filtered;
}
vm.filterCards=function(){applyFilters();};
vm.selectCard=function(card){vm.selectedCard=vm.selectedCard===card?null:card;};
loadCards();
}]);
})();