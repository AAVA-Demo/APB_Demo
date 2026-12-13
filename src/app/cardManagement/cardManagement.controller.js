(function(){
'use strict';
angular.module('cardManagement').controller('CardManagementController',['$scope','AuthService','CreditCardDataService','SpendAnalysisService',function($scope,AuthService,CreditCardDataService,SpendAnalysisService){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.cardAnalysis=null;
vm.loading=true;
vm.filterType='';
function init(){
AuthService.validateSession().then(function(user){
return CreditCardDataService.fetchUserCards(user.userId);
}).then(function(cards){
vm.cards=cards;
vm.loading=false;
}).catch(function(error){
console.error('Error loading cards:',error);
vm.loading=false;
});
}
vm.selectCard=function(card){
vm.selectedCard=card;
SpendAnalysisService.analyzeCardSpend(card.cardId).then(function(analysis){
vm.cardAnalysis=analysis;
});
};
vm.getStatusClass=function(status){
if(status==='active')return 'status-active';
if(status==='inactive')return 'status-inactive';
if(status==='blocked')return 'status-blocked';
return '';
};
vm.filteredCards=function(){
if(!vm.filterType)return vm.cards;
return vm.cards.filter(function(card){
return card.cardType===vm.filterType;
});
};
init();
}]);
})();