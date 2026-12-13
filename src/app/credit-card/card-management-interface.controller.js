(function(){
'use strict';
angular.module('creditCard.multiManagement',[]).controller('CardManagementInterfaceController',['CardDataRepositoryService','AuthenticationService','$scope',function(CardDataRepositoryService,AuthenticationService,$scope){
var vm=this;
vm.cards=[];
vm.selectedCards=[];
vm.comparison=null;
vm.loading=true;
vm.error=null;
vm.authenticated=false;
function init(){
AuthenticationService.validateUser()
.then(function(){
vm.authenticated=true;
loadCards();
},function(error){
vm.error='Authentication failed';
vm.loading=false;
});
}
function loadCards(){
vm.loading=true;
CardDataRepositoryService.getAllCards()
.then(function(cards){
vm.cards=cards;
vm.loading=false;
},function(error){
vm.error='Failed to load cards';
vm.loading=false;
});
}
vm.toggleCardSelection=function(card){
var idx=vm.selectedCards.indexOf(card);
if(idx>-1){vm.selectedCards.splice(idx,1);}else{vm.selectedCards.push(card);}
};
vm.compareCards=function(){
if(vm.selectedCards.length<2){alert('Select at least 2 cards');return;}
var totalLimit=vm.selectedCards.reduce(function(sum,c){return sum+(c.creditLimit||0);},0);
var totalAvailable=vm.selectedCards.reduce(function(sum,c){return sum+(c.availableCredit||0);},0);
var totalSpend=vm.selectedCards.reduce(function(sum,c){return sum+(c.monthlySpend||0);},0);
vm.comparison={cards:vm.selectedCards,comparisonMetrics:{totalCreditLimit:totalLimit,totalAvailableCredit:totalAvailable,totalMonthlySpend:totalSpend}};
};
init();
}]);
})();